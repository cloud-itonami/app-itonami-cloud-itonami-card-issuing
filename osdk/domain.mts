import { createHash } from "node:crypto";
import { SqliteCardIssuingStore, sha256Hex } from "./sqlite-store.mts";

/**
 * Card-issuing domain logic for the OSDK/OaC wrap.
 *
 * Mirrors the .kotoba actor in `src/cardissuing/`:
 * - facts.kotoba   -> JURISDICTION_CATALOG (G2 spec-basis table) and
 *                     DEFAULT_RESTRICTED_MCCS.
 * - governor.kotoba -> hard checks: unknown jurisdiction, sanctions
 *                     hit, unverified funding account, unsponsored BIN,
 *                     Luhn-invalid card reference, already issued,
 *                     already sponsored, invalid lifecycle transition,
 *                     velocity limit, MCC restriction, insufficient
 *                     funds/credit, duplicate authorization decision,
 *                     invalid/already-disputed dispute target.
 * - phase.kotoba   -> phases 0..3. :bin/sponsor, :card/issue,
 *                     :card/lifecycle, :authorization/decide and
 *                     :dispute/initiate are NEVER auto-eligible at any
 *                     phase (permanent invariant).
 *
 * PCI / ADR-0093 invariants:
 * - A raw PAN is never persisted or logged. A synthetic PAN supplied
 *   to issuance is Luhn-checked and immediately replaced by a
 *   tokenized reference `tok_<sha256-prefix>`; the raw digits are
 *   discarded before storage or receipts.
 * - Any stored field matching a raw PAN pattern is rejected
 *   fail-closed.
 * - Actuation ops require an explicit human approval receipt bound to
 *   the exact validationDigest, otherwise the result is
 *   { ok: false, escalated: true, reason: "PHASE_APPROVAL_REQUIRED" }.
 */

export const ACTUATION_OPS = [
  "bin-sponsor",
  "card-issue",
  "card-lifecycle",
  "authorization-decide",
  "dispute-initiate",
] as const;
export type ActuationOp = (typeof ACTUATION_OPS)[number];

/** Raw PAN pattern: 13-19 consecutive digits, optionally space/dash grouped. */
export const RAW_PAN_PATTERN = /\b(?:\d[ -]?){12,18}\d\b/;

export function luhnValid(digits: string): boolean {
  if (!/^\d+$/.test(digits)) return false;
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let d = digits.charCodeAt(i) - 48;
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return sum % 10 === 0;
}

export function luhnCheckDigit(payloadDigits: string): number {
  if (!/^\d+$/.test(payloadDigits)) {
    throw new Error("luhn-check-digit: payload must be all-digits");
  }
  let sum = 0;
  let double = true;
  for (let i = payloadDigits.length - 1; i >= 0; i -= 1) {
    let d = payloadDigits.charCodeAt(i) - 48;
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return (10 - (sum % 10)) % 10;
}

/** Mask a synthetic card reference the way registry.kotoba `masked` does. */
export function maskedCardReference(cardReference: string): string {
  if (cardReference.length < 10) return cardReference;
  return `${cardReference.slice(0, 6)}******${cardReference.slice(-4)}`;
}

function containsRawPan(value: unknown): boolean {
  if (typeof value === "string") return RAW_PAN_PATTERN.test(value);
  if (Array.isArray(value)) return value.some(containsRawPan);
  if (value !== null && typeof value === "object") {
    return Object.values(value as Record<string, unknown>).some(containsRawPan);
  }
  return false;
}

/**
 * Tokenize a synthetic PAN: Luhn-validate, then immediately replace
 * with `tok_<sha256-prefix>`. The raw value never reaches storage,
 * audit payloads, or receipts.
 */
export function tokenizeSyntheticPan(rawPan: string): { cardRef: string; masked: string } {
  const digits = rawPan.replace(/[ -]/g, "");
  if (!/^\d{13,19}$/.test(digits)) {
    throw new Error("tokenizeSyntheticPan: synthetic PAN must be 13-19 digits");
  }
  if (!luhnValid(digits)) {
    throw new Error("tokenizeSyntheticPan: synthetic PAN failed Luhn check");
  }
  const digest = createHash("sha256").update(digits, "utf8").digest("hex");
  return { cardRef: `tok_${digest.slice(0, 24)}`, masked: maskedCardReference(digits) };
}

// ---------------------------------------------------------------------------
// G2 regulatory catalog (mirrors src/cardissuing/facts.kotoba exactly)
// ---------------------------------------------------------------------------

export interface JurisdictionRequirement {
  readonly name: string;
  readonly ownerAuthority: string;
  readonly legalBasis: string;
  readonly nationalSpec: string;
  readonly provenance: string;
  readonly requiredEvidence: readonly string[];
}

export const JURISDICTION_CATALOG: Readonly<Record<string, JurisdictionRequirement>> = {
  JPN: {
    name: "Japan",
    ownerAuthority:
      "経済産業省 (Ministry of Economy, Trade and Industry, METI) / 金融庁 (Financial Services Agency, FSA)",
    legalBasis:
      "割賦販売法 (Installment Sales Act) -- 包括信用購入あっせん業者登録制度 / 資金決済に関する法律 (Payment Services Act)",
    nationalSpec: "クレジットカード発行者(包括信用購入あっせん業)登録要件 + 資金移動業/前払式支払手段発行者の登録・供託要件",
    provenance: "https://www.meti.go.jp/policy/economy/consumer_transaction/credit/index.html",
    requiredEvidence: [
      "本人確認記録 (identity-verification-record)",
      "資金源確認記録 (funding-source-verification-record)",
      "口座開設記録 (account-opening-record)",
      "制裁リストスクリーニング記録 (sanctions-screening-record)",
    ],
  },
  USA: {
    name: "United States",
    ownerAuthority:
      "Consumer Financial Protection Bureau (CFPB) / Office of the Comptroller of the Currency (OCC)",
    legalBasis:
      "Truth in Lending Act (TILA) / Regulation Z, 12 C.F.R. Part 1026 (credit-card issuer disclosure, billing and authorization requirements)",
    nationalSpec:
      "Card-issuing bank/EMI Regulation Z compliance + national-bank card-program licensing (OCC) or state money-transmitter licensing for non-bank issuers",
    provenance: "https://www.consumerfinance.gov/rules-policy/regulations/1026/",
    requiredEvidence: [
      "Identity-verification record",
      "Funding-source-verification record",
      "Account-opening record",
      "Sanctions-screening record",
    ],
  },
  GBR: {
    name: "United Kingdom",
    ownerAuthority: "Financial Conduct Authority (FCA)",
    legalBasis:
      "Electronic Money Regulations 2011 / Payment Services Regulations 2017 / Consumer Credit Act 1974 (for credit-card issuers)",
    nationalSpec:
      "E-money-institution or credit-institution card-issuing authorization + consumer-credit card-issuer conduct requirements",
    provenance: "https://www.fca.org.uk/firms/electronic-money-e-money",
    requiredEvidence: [
      "Identity-verification record",
      "Funding-source-verification record",
      "Account-opening record",
      "Sanctions-screening record",
    ],
  },
  DEU: {
    name: "Germany",
    ownerAuthority: "Bundesanstalt für Finanzdienstleistungsaufsicht (BaFin)",
    legalBasis: "Zahlungsdiensteaufsichtsgesetz (ZAG) -- E-Geld-Institute / Kreditinstitute licensing for card issuance",
    nationalSpec: "E-Geld-Institut oder Kreditinstitut Kartenausgabe-Zulassung und Sanktionslistenprüfung",
    provenance: "https://www.bafin.de/DE/Aufsicht/ZahlungsdiensteEGeld/zahlungsdiensteegeld_node.html",
    requiredEvidence: [
      "Identitätsprüfungsprotokoll (identity-verification-record)",
      "Mittelherkunftsnachweis (funding-source-verification-record)",
      "Kontoeröffnungsprotokoll (account-opening-record)",
      "Sanktionslisten-Screening-Protokoll (sanctions-screening-record)",
    ],
  },
};

/** Mirrors facts.kotoba default-restricted-mccs (7995 betting, 5993 cigar, 5122 drugs wholesale). */
export const DEFAULT_RESTRICTED_MCCS: ReadonlySet<string> = new Set(["7995", "5993", "5122"]);

export function getJurisdictionCoverage(iso3s: readonly string[]): {
  requested: number;
  covered: number;
  coveredJurisdictions: string[];
  missingJurisdictions: string[];
} {
  const covered = iso3s.filter((iso3) => Object.hasOwn(JURISDICTION_CATALOG, iso3));
  const missing = iso3s.filter((iso3) => !Object.hasOwn(JURISDICTION_CATALOG, iso3));
  return {
    requested: iso3s.length,
    covered: covered.length,
    coveredJurisdictions: [...covered].sort(),
    missingJurisdictions: [...missing].sort(),
  };
}

// ---------------------------------------------------------------------------
// Phase gate (mirrors phase.kotoba)
// ---------------------------------------------------------------------------

export const PHASE_WRITES: Readonly<Record<number, readonly string[]>> = {
  0: [],
  1: ["cardholder-intake"],
  2: ["cardholder-intake", "bin-assess", "kyc-screen"],
  3: [
    "cardholder-intake",
    "bin-assess",
    "kyc-screen",
    "bin-sponsor",
    "card-issue",
    "card-lifecycle",
    "authorization-decide",
    "dispute-initiate",
  ],
};

/** Ops that may auto-commit at phase 3. Actuation ops are permanently absent. */
export const PHASE_AUTO_AT_3: ReadonlySet<string> = new Set(["cardholder-intake"]);

export const DEFAULT_PHASE = 3;

export type HumanApprovalRef = string;

export interface GovernorResult {
  readonly ok: boolean;
  readonly hardViolations: readonly string[];
  readonly escalate: boolean;
  readonly reason?: string;
}

function phaseEscalation(): GovernorResult {
  return { ok: false, hardViolations: [], escalate: true, reason: "PHASE_APPROVAL_REQUIRED" };
}

// ---------------------------------------------------------------------------
// Domain records stored in SQLite
// ---------------------------------------------------------------------------

export interface CardholderRecord {
  readonly cardholderId: string;
  readonly jurisdiction: string;
  readonly status: string;
  readonly bin: string;
  readonly fundingAccountRef: string;
  readonly cardRef?: string;
  readonly cardIssued: boolean;
  readonly dailySpendUsedMinor: number;
  readonly dailyLimitMinor: number;
  readonly availableBalanceMinor: number;
  readonly creditLimitMinor?: number;
  readonly fundingVerified: boolean;
}

export interface KycScreenRecord {
  readonly cardholderId: string;
  readonly verdict: string;
}

export interface SponsorshipRecord {
  readonly bin: string;
  readonly active: boolean;
}

export interface AuthorizationDecisionRecord {
  readonly transactionId: string;
  readonly cardholderId: string;
  readonly decision: string;
  readonly amountMinor: number;
  readonly mcc: string;
}

export interface DisputeRecord {
  readonly transactionId: string;
  readonly reason: string;
}

export interface LifecycleEventRecord {
  readonly cardholderId: string;
  readonly event: string;
  readonly fromStatus: string;
  readonly toStatus: string;
  readonly recordedAt: string;
}

const LEGAL_PREDECESSOR: Readonly<Record<string, readonly string[]>> = {
  activate: ["issued"],
  block: ["active"],
  reissue: ["blocked"],
  close: ["issued", "active", "blocked"],
};

const LIFECYCLE_NEXT_STATUS: Readonly<Record<string, string>> = {
  activate: "active",
  block: "blocked",
  reissue: "issued",
  close: "closed",
};

export class CardIssuingDomain {
  readonly store: SqliteCardIssuingStore;
  readonly phase: number;

  constructor(store: SqliteCardIssuingStore, phase: number = DEFAULT_PHASE) {
    this.store = store;
    this.phase = phase;
  }

  private writesForPhase(): readonly string[] {
    return PHASE_WRITES[this.phase] ?? PHASE_WRITES[DEFAULT_PHASE] ?? [];
  }

  private requireWriteEnabled(op: string): GovernorResult | undefined {
    if (!this.writesForPhase().includes(op)) {
      return { ok: false, hardViolations: [`phase-disabled:${op}`], escalate: false, reason: "PHASE_DISABLED" };
    }
    return undefined;
  }

  /**
   * Actuation gate: a non-empty humanApprovalRef bound to the exact
   * validationDigest is mandatory. Without it the op escalates with
   * PHASE_APPROVAL_REQUIRED and nothing is written.
   */
  private requireActuationApproval(
    op: ActuationOp,
    humanApprovalRef: HumanApprovalRef | undefined,
    validationDigest: string | undefined,
    expectedDigest: string,
  ): GovernorResult | undefined {
    const bound =
      typeof humanApprovalRef === "string" &&
      humanApprovalRef.trim().length > 0 &&
      validationDigest === expectedDigest;
    if (!bound) return phaseEscalation();
    void op;
    return undefined;
  }

  private audit(action: string, subject: string, payload: unknown): void {
    this.store.appendAudit({ action, subject, payloadDigest: sha256Hex(JSON.stringify(payload)) });
  }

  // --- intake (only auto-eligible write, phase >= 1) ----------------------

  intakeCardholder(input: {
    cardholderId: string;
    jurisdiction: string;
    bin: string;
    fundingAccountRef: string;
    fundingVerified?: boolean;
    availableBalanceMinor?: number;
    creditLimitMinor?: number;
    dailyLimitMinor?: number;
    syntheticPan?: string;
  }): { ok: boolean; reason?: string; record?: CardholderRecord } {
    const disabled = this.requireWriteEnabled("cardholder-intake");
    if (disabled) return { ok: false, reason: disabled.reason };
    if (!Object.hasOwn(JURISDICTION_CATALOG, input.jurisdiction)) {
      return { ok: false, reason: "UNKNOWN_JURISDICTION" };
    }
    if (containsRawPan(input)) return { ok: false, reason: "RAW_PAN_REJECTED" };
    if (input.syntheticPan !== undefined) {
      // Intake may never set a card reference (governor check 12).
      return { ok: false, reason: "INTAKE_FORBIDDEN_FIELD" };
    }
    const existing = this.store.getRecord<CardholderRecord>("CardholderAccount", input.cardholderId);
    if (existing && existing.status !== "intake") {
      return { ok: false, reason: "POST_ISSUE_INTAKE_BLOCKED" };
    }
    const record: CardholderRecord = {
      cardholderId: input.cardholderId,
      jurisdiction: input.jurisdiction,
      status: "intake",
      bin: input.bin,
      fundingAccountRef: input.fundingAccountRef,
      cardIssued: false,
      dailySpendUsedMinor: existing?.dailySpendUsedMinor ?? 0,
      dailyLimitMinor: input.dailyLimitMinor ?? existing?.dailyLimitMinor ?? 0,
      availableBalanceMinor: input.availableBalanceMinor ?? existing?.availableBalanceMinor ?? 0,
      creditLimitMinor: input.creditLimitMinor ?? existing?.creditLimitMinor,
      fundingVerified: input.fundingVerified ?? existing?.fundingVerified ?? false,
    };
    this.store.putRecord("CardholderAccount", record.cardholderId, record);
    this.audit("intake-cardholder", record.cardholderId, record);
    return { ok: true, record };
  }

  // --- assessment / screening (phase >= 2 writes, approval-gated) ---------

  assessBinJurisdiction(input: {
    cardholderId: string;
    iso3: string;
    specBasisCited: boolean;
  }): { ok: boolean; reason?: string } {
    const disabled = this.requireWriteEnabled("bin-assess");
    if (disabled) return { ok: false, reason: disabled.reason };
    if (containsRawPan(input)) return { ok: false, reason: "RAW_PAN_REJECTED" };
    if (!Object.hasOwn(JURISDICTION_CATALOG, input.iso3)) {
      return { ok: false, reason: "UNKNOWN_JURISDICTION" };
    }
    if (!input.specBasisCited) return { ok: false, reason: "NO_SPEC_BASIS" };
    this.audit("assess-bin-jurisdiction", input.cardholderId, input);
    return { ok: true };
  }

  screenKycSanctions(input: {
    cardholderId: string;
    verdict: "clear" | "hit";
  }): { ok: boolean; reason?: string } {
    const disabled = this.requireWriteEnabled("kyc-screen");
    if (disabled) return { ok: false, reason: disabled.reason };
    if (containsRawPan(input)) return { ok: false, reason: "RAW_PAN_REJECTED" };
    const record: KycScreenRecord = { cardholderId: input.cardholderId, verdict: input.verdict };
    this.store.putRecord("KycScreening", input.cardholderId, record);
    this.audit("screen-kyc-sanctions", input.cardholderId, record);
    return { ok: true };
  }

  // --- actuation ops -------------------------------------------------------

  sponsorBinProgram(input: {
    bin: string;
    jurisdiction: string;
    humanApprovalRef?: string;
    validationDigest?: string;
  }): { ok: boolean; escalated?: boolean; reason?: string } {
    const disabled = this.requireWriteEnabled("bin-sponsor");
    if (disabled) return { ok: false, reason: disabled.reason };
    if (containsRawPan(input)) return { ok: false, reason: "RAW_PAN_REJECTED" };
    if (!Object.hasOwn(JURISDICTION_CATALOG, input.jurisdiction)) {
      return { ok: false, reason: "UNKNOWN_JURISDICTION" };
    }
    const existing = this.store.getRecord<SponsorshipRecord>("BinProgram", input.bin);
    if (existing?.active) return { ok: false, reason: "ALREADY_SPONSORED" };
    const expected = actuationValidationDigest("bin-sponsor", input.bin);
    const gate = this.requireActuationApproval("bin-sponsor", input.humanApprovalRef, input.validationDigest, expected);
    if (gate) return { ok: false, escalated: true, reason: gate.reason };
    const record: SponsorshipRecord = { bin: input.bin, active: true };
    this.store.putRecord("BinProgram", input.bin, record);
    this.audit("sponsor-bin-program", input.bin, { ...record, humanApprovalRef: input.humanApprovalRef });
    return { ok: true };
  }

  issueTokenizedCard(input: {
    cardholderId: string;
    syntheticPan: string;
    humanApprovalRef?: string;
    validationDigest?: string;
  }): { ok: boolean; escalated?: boolean; reason?: string; cardRef?: string } {
    const disabled = this.requireWriteEnabled("card-issue");
    if (disabled) return { ok: false, reason: disabled.reason };
    // Tokenize first: Luhn-check the synthetic PAN, discard raw digits.
    let tokenized: { cardRef: string; masked: string };
    try {
      tokenized = tokenizeSyntheticPan(input.syntheticPan);
    } catch (err) {
      return { ok: false, reason: err instanceof Error ? err.message : String(err) };
    }
    const cardholder = this.store.getRecord<CardholderRecord>("CardholderAccount", input.cardholderId);
    if (!cardholder) return { ok: false, reason: "CARDHOLDER_NOT_FOUND" };
    if (cardholder.cardIssued) return { ok: false, reason: "ALREADY_ISSUED" };
    const kyc = this.store.getRecord<KycScreenRecord>("KycScreening", input.cardholderId);
    if (kyc?.verdict === "hit") return { ok: false, reason: "SANCTIONS_HIT" };
    if (kyc?.verdict !== "clear") return { ok: false, reason: "KYC_INCOMPLETE" };
    if (!cardholder.fundingVerified) return { ok: false, reason: "FUNDING_ACCOUNT_UNVERIFIED" };
    const sponsorship = this.store.getRecord<SponsorshipRecord>("BinProgram", cardholder.bin);
    if (!sponsorship?.active) return { ok: false, reason: "BIN_NOT_SPONSORED" };
    const expected = actuationValidationDigest("card-issue", input.cardholderId, tokenized.cardRef);
    const gate = this.requireActuationApproval("card-issue", input.humanApprovalRef, input.validationDigest, expected);
    if (gate) return { ok: false, escalated: true, reason: gate.reason };
    const issued: CardholderRecord = { ...cardholder, status: "issued", cardRef: tokenized.cardRef, cardIssued: true };
    this.store.putRecord("CardholderAccount", issued.cardholderId, issued);
    this.store.putRecord("IssuedCard", tokenized.cardRef, {
      cardRef: tokenized.cardRef,
      cardholderId: input.cardholderId,
      maskedReference: tokenized.masked,
      status: "issued",
    });
    this.audit("issue-tokenized-card", input.cardholderId, { cardRef: tokenized.cardRef });
    return { ok: true, cardRef: tokenized.cardRef };
  }

  decideAuthorization(input: {
    cardholderId: string;
    transactionId: string;
    decision: "approve" | "decline";
    amountMinor: number;
    mcc: string;
    humanApprovalRef?: string;
    validationDigest?: string;
  }): { ok: boolean; escalated?: boolean; reason?: string } {
    const disabled = this.requireWriteEnabled("authorization-decide");
    if (disabled) return { ok: false, reason: disabled.reason };
    if (containsRawPan(input)) return { ok: false, reason: "RAW_PAN_REJECTED" };
    const cardholder = this.store.getRecord<CardholderRecord>("CardholderAccount", input.cardholderId);
    if (!cardholder) return { ok: false, reason: "CARDHOLDER_NOT_FOUND" };
    if (cardholder.status === "closed" || cardholder.status === "blocked") {
      return { ok: false, reason: "CARD_CLOSED_OR_BLOCKED" };
    }
    const existing = this.store.getRecord<AuthorizationDecisionRecord>("IssuerAuthorization", input.transactionId);
    if (existing) return { ok: false, reason: "ALREADY_DECIDED" };
    if (input.decision === "approve") {
      if (!cardholder.fundingVerified) return { ok: false, reason: "FUNDING_ACCOUNT_UNVERIFIED" };
      if (DEFAULT_RESTRICTED_MCCS.has(input.mcc)) return { ok: false, reason: "MCC_RESTRICTED" };
      if (cardholder.dailyLimitMinor > 0 && cardholder.dailySpendUsedMinor + input.amountMinor > cardholder.dailyLimitMinor) {
        return { ok: false, reason: "VELOCITY_LIMIT_EXCEEDED" };
      }
      const available = cardholder.creditLimitMinor !== undefined
        ? cardholder.creditLimitMinor - cardholder.dailySpendUsedMinor
        : cardholder.availableBalanceMinor;
      if (input.amountMinor > available) return { ok: false, reason: "INSUFFICIENT_FUNDS" };
    }
    const expected = actuationValidationDigest("authorization-decide", input.transactionId);
    const gate = this.requireActuationApproval("authorization-decide", input.humanApprovalRef, input.validationDigest, expected);
    if (gate) return { ok: false, escalated: true, reason: gate.reason };
    const record: AuthorizationDecisionRecord = {
      transactionId: input.transactionId,
      cardholderId: input.cardholderId,
      decision: input.decision,
      amountMinor: input.amountMinor,
      mcc: input.mcc,
    };
    this.store.putRecord("IssuerAuthorization", input.transactionId, record);
    this.audit("decide-authorization", input.transactionId, record);
    return { ok: true };
  }

  transitionCardLifecycle(input: {
    cardholderId: string;
    event: "activate" | "block" | "reissue" | "close";
    humanApprovalRef?: string;
    validationDigest?: string;
  }): { ok: boolean; escalated?: boolean; reason?: string } {
    const disabled = this.requireWriteEnabled("card-lifecycle");
    if (disabled) return { ok: false, reason: disabled.reason };
    if (containsRawPan(input)) return { ok: false, reason: "RAW_PAN_REJECTED" };
    const cardholder = this.store.getRecord<CardholderRecord>("CardholderAccount", input.cardholderId);
    if (!cardholder) return { ok: false, reason: "CARDHOLDER_NOT_FOUND" };
    const allowed = LEGAL_PREDECESSOR[input.event];
    if (!allowed || !allowed.includes(cardholder.status)) {
      return { ok: false, reason: "LIFECYCLE_TRANSITION_INVALID" };
    }
    const expected = actuationValidationDigest("card-lifecycle", input.cardholderId, input.event);
    const gate = this.requireActuationApproval("card-lifecycle", input.humanApprovalRef, input.validationDigest, expected);
    if (gate) return { ok: false, escalated: true, reason: gate.reason };
    const toStatus = LIFECYCLE_NEXT_STATUS[input.event] ?? cardholder.status;
    const updated: CardholderRecord = { ...cardholder, status: toStatus };
    this.store.putRecord("CardholderAccount", updated.cardholderId, updated);
    const eventRecord: LifecycleEventRecord = {
      cardholderId: input.cardholderId,
      event: input.event,
      fromStatus: cardholder.status,
      toStatus,
      recordedAt: new Date().toISOString(),
    };
    this.store.putRecord("CardLifecycleEvent", `${input.cardholderId}#${input.event}@${eventRecord.recordedAt}`, eventRecord);
    this.audit("transition-card-lifecycle", input.cardholderId, eventRecord);
    return { ok: true };
  }

  initiateIssuerDispute(input: {
    transactionId: string;
    reason: string;
    humanApprovalRef?: string;
    validationDigest?: string;
  }): { ok: boolean; escalated?: boolean; reason?: string } {
    const disabled = this.requireWriteEnabled("dispute-initiate");
    if (disabled) return { ok: false, reason: disabled.reason };
    if (containsRawPan(input)) return { ok: false, reason: "RAW_PAN_REJECTED" };
    const decision = this.store.getRecord<AuthorizationDecisionRecord>("IssuerAuthorization", input.transactionId);
    if (!decision || decision.decision !== "approve") {
      return { ok: false, reason: "DISPUTE_TARGET_INVALID" };
    }
    const existing = this.store.getRecord<DisputeRecord>("DisputeInitiation", input.transactionId);
    if (existing) return { ok: false, reason: "ALREADY_DISPUTED" };
    const expected = actuationValidationDigest("dispute-initiate", input.transactionId);
    const gate = this.requireActuationApproval("dispute-initiate", input.humanApprovalRef, input.validationDigest, expected);
    if (gate) return { ok: false, escalated: true, reason: gate.reason };
    const record: DisputeRecord = { transactionId: input.transactionId, reason: input.reason };
    this.store.putRecord("DisputeInitiation", input.transactionId, record);
    this.audit("initiate-issuer-dispute", input.transactionId, record);
    return { ok: true };
  }

  // --- read-only functions ---------------------------------------------------

  getAvailableLimit(cardholderId: string): { ok: boolean; availableMinor?: number; reason?: string } {
    const cardholder = this.store.getRecord<CardholderRecord>("CardholderAccount", cardholderId);
    if (!cardholder) return { ok: false, reason: "CARDHOLDER_NOT_FOUND" };
    const available = cardholder.creditLimitMinor !== undefined
      ? cardholder.creditLimitMinor - cardholder.dailySpendUsedMinor
      : cardholder.availableBalanceMinor;
    return { ok: true, availableMinor: available };
  }

  listCardLifecycle(cardholderId: string): LifecycleEventRecord[] {
    return this.store
      .listRecords<LifecycleEventRecord>("CardLifecycleEvent")
      .filter((record) => record.cardholderId === cardholderId);
  }

  getJurisdictionCoverage(iso3s: readonly string[]) {
    return getJurisdictionCoverage(iso3s);
  }

  verifyAuditChain() {
    return this.store.verifyAuditChain();
  }
}

/** Digests callers must bind into the human approval receipt per actuation op. */
export function actuationValidationDigest(op: ActuationOp, subject: string, extra?: string): string {
  return sha256Hex(JSON.stringify({ op, subject, extra: extra ?? "" }));
}
