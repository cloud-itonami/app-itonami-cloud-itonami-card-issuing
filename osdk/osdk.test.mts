import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { ACTION_BINDINGS, CROSS_ONTOLOGY_MODE, ONTOLOGY_RID, type ActionApiName } from "./constants.mts";
import { computeValidationDigest, createDomainOsdkRuntime, getSchemaSummary } from "./runtime.mts";
import {
  CardIssuingDomain,
  JURISDICTION_CATALOG,
  actuationValidationDigest,
  getJurisdictionCoverage,
  luhnValid,
  tokenizeSyntheticPan,
} from "./domain.mts";
import { SqliteCardIssuingStore } from "./sqlite-store.mts";
import {
  LiveCardSchemeRailAdapter,
  SandboxCardRailAdapter,
  decodeIso8583,
  encodeIso8583,
} from "./iso8583-adapter.mts";

const osdkDir = import.meta.dirname;

// Luhn-valid synthetic test PAN (never a real card number).
const SYNTHETIC_PAN = "4532015112830366";

function withTempStore<T>(fn: (store: SqliteCardIssuingStore) => T): T {
  const dir = mkdtempSync(join(process.env.TMPDIR ?? "/tmp", "cardissuing-test-"));
  const store = new SqliteCardIssuingStore(join(dir, "cardissuing.db"));
  try {
    return fn(store);
  } finally {
    store.close();
    rmSync(dir, { recursive: true, force: true });
  }
}

function readyCardholder(domain: CardIssuingDomain, cardholderId: string): void {
  const intake = domain.intakeCardholder({
    cardholderId,
    jurisdiction: "JPN",
    bin: "457173",
    fundingAccountRef: "fa-1",
    fundingVerified: true,
    availableBalanceMinor: 100000,
    dailyLimitMinor: 50000,
  });
  assert.equal(intake.ok, true, JSON.stringify(intake));
  assert.equal(domain.screenKycSanctions({ cardholderId, verdict: "clear" }).ok, true);
  const sponsorDigest = actuationValidationDigest("bin-sponsor", "457173");
  assert.equal(
    domain.sponsorBinProgram({ bin: "457173", jurisdiction: "JPN", humanApprovalRef: "human-approval-1", validationDigest: sponsorDigest }).ok,
    true,
  );
}

describe("cloud-itonami/app-itonami-cloud-itonami-card-issuing Palantir OSDK & Kotoba OaC", () => {
  it("matches compiled ontology IR, generated SDK manifest, and Kotoba OaC companion", () => {
    const manifest = JSON.parse(readFileSync(join(osdkDir, "sdk-manifest.json"), "utf8")) as {
      ontologyRid: string; ontologySha256: string; sdkTreeSha256: string; fileCount: number;
    };
    const summary = getSchemaSummary();
    assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
    assert.match(manifest.ontologySha256, /^[0-9a-f]{64}$/);
    assert.match(manifest.sdkTreeSha256, /^[0-9a-f]{64}$/);
    assert.ok(manifest.fileCount >= 6);
    assert.ok(summary.objectTypes.includes("CardholderAccount"));
    assert.ok(summary.objectTypes.includes("IssuedCard"));
    assert.ok(summary.actionTypes.includes("intake-cardholder"));
    assert.ok(summary.actionTypes.includes("issueTokenizedCard") || summary.actionTypes.length >= 8);
    assert.ok(summary.linkTypes.length >= 5);
    const oacTxt = readFileSync(join(osdkDir, "ontology.oac.kotoba"), "utf8");
    assert.match(oacTxt, /\(:schema-version "kotoba\/oac\/v1"\)/);
    assert.match(oacTxt, /\(:verification-state :hypothesis\)/);
    if (CROSS_ONTOLOGY_MODE) {
      assert.equal(summary.interfaceTypes.length, 0, "Zero duplicate local interfaces in cross-ontology mode");
      assert.ok(summary.importedInterfaceTypes.includes("gov.DomainGovernedArtifact"));
      assert.ok(summary.importedObjectTypes.includes("gov.RepositoryAnchor"));
      assert.ok(summary.importedObjectTypes.includes("oac.SekaiShushuDomain"));
      assert.ok(summary.crossOntologyLinks.length >= 2);
      assert.equal(summary.docsManifestPresent, true);
    }
  });

  it("enforces VALIDATE_ONLY -> VALIDATE_AND_EXECUTE and Green-Cross fail-closed", () => {
    const runtime = createDomainOsdkRuntime();
    const firstAction = "intake-cardholder" as ActionApiName;
    const binding = ACTION_BINDINGS[firstAction];
    const badPk = runtime.executeAction(firstAction, "VALIDATE_ONLY", { egressPermitted: false });
    assert.equal(badPk.ok, false);
    const badEgress = runtime.executeAction(firstAction, "VALIDATE_ONLY", { [binding.primaryKey]: "id-1", egressPermitted: true });
    assert.equal(badEgress.ok, false);
    const badSecretKey = runtime.executeAction(firstAction, "VALIDATE_ONLY", { [binding.primaryKey]: "id-secret-key", egressPermitted: false, token: "synthetic-redacted-key" });
    assert.equal(badSecretKey.ok, false);
    const payload: Record<string, unknown> = {
      [binding.primaryKey]: "id-valid-001", jurisdictionIso3: "JPN", bin: "457173", fundingAccountRef: "fa-1", fundingVerified: true, egressPermitted: false, executionMode: "VALIDATE_ONLY", governanceStatus: "admitted", createdAt: "2026-12-15T00:00:00.000Z",
    };
    const digest = computeValidationDigest(payload);
    payload.validationDigest = digest;
    const dry = runtime.executeAction(firstAction, "VALIDATE_ONLY", payload);
    assert.equal(dry.ok, true);
    assert.equal(runtime.listObjects(binding.objectType).length, 0);
    const exec = runtime.executeAction(firstAction, "VALIDATE_AND_EXECUTE", { ...payload, executionMode: "VALIDATE_AND_EXECUTE" });
    assert.equal(exec.ok, true);
    assert.equal(runtime.listObjects(binding.objectType).length, 1);
    const dup = runtime.executeAction(firstAction, "VALIDATE_AND_EXECUTE", payload);
    assert.equal(dup.ok, false);
  });

  it("classifies the ontology honestly as hypothesis", () => {
    const classification = JSON.parse(readFileSync(join(osdkDir, "ontology-classification.json"), "utf8"));
    assert.equal(classification.status, "hypothesis");
    assert.equal(classification.deterministic, false);
    assert.equal(classification.codebookSha256, null);
    assert.equal(classification.reason, "domain-actor-osdk-replacing-taxonomy-stub");
    const pkg = JSON.parse(readFileSync(join(osdkDir, "package.json"), "utf8"));
    assert.equal(pkg.verificationState, "hypothesis");
  });

  it("mirrors the G2 jurisdiction catalog and fails closed on unknown ISO3", () => {
    assert.deepEqual(Object.keys(JURISDICTION_CATALOG).sort(), ["DEU", "GBR", "JPN", "USA"]);
    const coverage = getJurisdictionCoverage(["JPN", "USA", "FRA"]);
    assert.equal(coverage.covered, 2);
    assert.deepEqual(coverage.missingJurisdictions, ["FRA"]);
    withTempStore((store) => {
      const domain = new CardIssuingDomain(store);
      const bad = domain.intakeCardholder({ cardholderId: "ch-x", jurisdiction: "FRA", bin: "457173", fundingAccountRef: "fa-1" });
      assert.equal(bad.ok, false);
      assert.equal(bad.reason, "UNKNOWN_JURISDICTION");
    });
  });

  it("tokenizes synthetic PANs and never persists raw PAN digits", () => {
    assert.equal(luhnValid(SYNTHETIC_PAN), true);
    assert.equal(luhnValid("4532015112830367"), false);
    const { cardRef } = tokenizeSyntheticPan(SYNTHETIC_PAN);
    assert.match(cardRef, /^tok_[0-9a-f]{24}$/);
    assert.ok(!cardRef.includes(SYNTHETIC_PAN));
    withTempStore((store) => {
      const domain = new CardIssuingDomain(store);
      readyCardholder(domain, "ch-1");
      const digest = actuationValidationDigest("card-issue", "ch-1", cardRef);
      const issued = domain.issueTokenizedCard({ cardholderId: "ch-1", syntheticPan: SYNTHETIC_PAN, humanApprovalRef: "human-1", validationDigest: digest });
      assert.equal(issued.ok, true, JSON.stringify(issued));
      assert.equal(issued.cardRef, cardRef);
      const rawRows = JSON.stringify(store.listRecords("IssuedCard")) + JSON.stringify(store.listRecords("CardholderAccount")) + JSON.stringify(store.listAudit());
      assert.ok(!rawRows.includes(SYNTHETIC_PAN), "raw PAN must never appear in stored rows or audit");
    });
  });

  it("rejects raw PAN patterns and Luhn-invalid synthetic PANs fail-closed", () => {
    withTempStore((store) => {
      const domain = new CardIssuingDomain(store);
      const raw = domain.intakeCardholder({ cardholderId: "ch-raw", jurisdiction: "JPN", bin: "457173", fundingAccountRef: SYNTHETIC_PAN });
      assert.equal(raw.ok, false);
      assert.equal(raw.reason, "RAW_PAN_REJECTED");
      readyCardholder(domain, "ch-2");
      const badLuhn = domain.issueTokenizedCard({ cardholderId: "ch-2", syntheticPan: "4532015112830367", humanApprovalRef: "h", validationDigest: "x" });
      assert.equal(badLuhn.ok, false);
    });
  });

  it("escalates every actuation op without a bound human approval", () => {
    withTempStore((store) => {
      const domain = new CardIssuingDomain(store);
      readyCardholder(domain, "ch-3");
      const { cardRef } = tokenizeSyntheticPan(SYNTHETIC_PAN);
      const noApproval = domain.issueTokenizedCard({ cardholderId: "ch-3", syntheticPan: SYNTHETIC_PAN });
      assert.equal(noApproval.ok, false);
      assert.equal(noApproval.escalated, true);
      assert.equal(noApproval.reason, "PHASE_APPROVAL_REQUIRED");
      const wrongDigest = domain.issueTokenizedCard({ cardholderId: "ch-3", syntheticPan: SYNTHETIC_PAN, humanApprovalRef: "human-1", validationDigest: "deadbeef" });
      assert.equal(wrongDigest.escalated, true);
      const digest = actuationValidationDigest("card-issue", "ch-3", cardRef);
      assert.equal(domain.issueTokenizedCard({ cardholderId: "ch-3", syntheticPan: SYNTHETIC_PAN, humanApprovalRef: "human-1", validationDigest: digest }).ok, true);
      // authorization decide + lifecycle + dispute all escalate without approval
      const decNo = domain.decideAuthorization({ cardholderId: "ch-3", transactionId: "tx-1", decision: "approve", amountMinor: 1000, mcc: "5411" });
      assert.equal(decNo.escalated, true);
      const decDigest = actuationValidationDigest("authorization-decide", "tx-1");
      assert.equal(domain.decideAuthorization({ cardholderId: "ch-3", transactionId: "tx-1", decision: "approve", amountMinor: 1000, mcc: "5411", humanApprovalRef: "h", validationDigest: decDigest }).ok, true);
      assert.equal(domain.decideAuthorization({ cardholderId: "ch-3", transactionId: "tx-1", decision: "approve", amountMinor: 1000, mcc: "5411", humanApprovalRef: "h", validationDigest: decDigest }).reason, "ALREADY_DECIDED");
      const dispDigest = actuationValidationDigest("dispute-initiate", "tx-1");
      assert.equal(domain.initiateIssuerDispute({ transactionId: "tx-1", reason: "goods-not-received" }).escalated, true);
      assert.equal(domain.initiateIssuerDispute({ transactionId: "tx-1", reason: "goods-not-received", humanApprovalRef: "h", validationDigest: dispDigest }).ok, true);
    });
  });

  it("enforces governor hard checks: sanctions, velocity, MCC, funds, lifecycle", () => {
    withTempStore((store) => {
      const domain = new CardIssuingDomain(store);
      readyCardholder(domain, "ch-4");
      assert.equal(domain.screenKycSanctions({ cardholderId: "ch-4", verdict: "hit" }).ok, true);
      const blocked = domain.issueTokenizedCard({ cardholderId: "ch-4", syntheticPan: SYNTHETIC_PAN, humanApprovalRef: "h", validationDigest: "x" });
      assert.equal(blocked.reason, "SANCTIONS_HIT");
      assert.equal(domain.screenKycSanctions({ cardholderId: "ch-4", verdict: "clear" }).ok, true);
      const { cardRef } = tokenizeSyntheticPan(SYNTHETIC_PAN);
      const digest = actuationValidationDigest("card-issue", "ch-4", cardRef);
      assert.equal(domain.issueTokenizedCard({ cardholderId: "ch-4", syntheticPan: SYNTHETIC_PAN, humanApprovalRef: "h", validationDigest: digest }).ok, true);
      const mcc = domain.decideAuthorization({ cardholderId: "ch-4", transactionId: "tx-mcc", decision: "approve", amountMinor: 100, mcc: "7995", humanApprovalRef: "h", validationDigest: "x" });
      assert.equal(mcc.reason, "MCC_RESTRICTED");
      const velocity = domain.decideAuthorization({ cardholderId: "ch-4", transactionId: "tx-vel", decision: "approve", amountMinor: 60000, mcc: "5411", humanApprovalRef: "h", validationDigest: "x" });
      assert.equal(velocity.reason, "VELOCITY_LIMIT_EXCEEDED");
      // illegal lifecycle: block is only legal from active
      const life = domain.transitionCardLifecycle({ cardholderId: "ch-4", event: "block", humanApprovalRef: "h", validationDigest: "x" });
      assert.equal(life.reason, "LIFECYCLE_TRANSITION_INVALID");
      const actDigest = actuationValidationDigest("card-lifecycle", "ch-4", "activate");
      assert.equal(domain.transitionCardLifecycle({ cardholderId: "ch-4", event: "activate", humanApprovalRef: "h", validationDigest: actDigest }).ok, true);
      assert.equal(domain.getAvailableLimit("ch-4").availableMinor, 100000);
      assert.ok(domain.listCardLifecycle("ch-4").length >= 1);
    });
  });

  it("persists across reload and detects audit-chain tampering", () => {
    const dir = mkdtempSync(join(process.env.TMPDIR ?? "/tmp", "cardissuing-reload-"));
    const dbPath = join(dir, "cardissuing.db");
    try {
      const first = new SqliteCardIssuingStore(dbPath);
      const domain1 = new CardIssuingDomain(first);
      readyCardholder(domain1, "ch-5");
      assert.equal(domain1.verifyAuditChain().ok, true);
      first.close();
      const second = new SqliteCardIssuingStore(dbPath);
      const domain2 = new CardIssuingDomain(second);
      assert.equal(domain2.verifyAuditChain().ok, true);
      assert.equal(domain2.getAvailableLimit("ch-5").ok, true);
      // Tamper: rewrite a payload digest directly in the ledger.
      second.db.prepare("UPDATE audit_ledger SET payload_digest = ? WHERE sequence = 1").run("f".repeat(64));
      assert.equal(second.verifyAuditChain().ok, false);
      second.close();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("roundtrips ISO 8583 0100/0110/0200/0210/0400/0410 structurally", () => {
    const sandbox = new SandboxCardRailAdapter();
    const wire0100 = sandbox.buildAuthorizationRequest({
      syntheticPan: SYNTHETIC_PAN, amountMinor: 2500, mcc: "5411", transmissionDateTime: "1221000000", stan: "000001",
    });
    assert.ok(wire0100.startsWith("0100"));
    const decoded = decodeIso8583(wire0100);
    assert.equal(decoded.mti, "0100");
    assert.equal(decoded.fields[4], "000000002500");
    const receipt = sandbox.processAuthorization(wire0100, {
      amountMinor: 2500, dailyLimitMinor: 50000, dailySpendUsedMinor: 0, mcc: "5411", restrictedMccs: new Set(["7995"]), cardBlocked: false,
    });
    assert.equal(receipt.approved, true);
    assert.equal(receipt.responseCode, "00");
    assert.match(receipt.cardRef, /^tok_[0-9a-f]{24}$/);
    assert.ok(!JSON.stringify(receipt).includes(SYNTHETIC_PAN));
    const declined = sandbox.processAuthorization(wire0100, {
      amountMinor: 2500, dailyLimitMinor: 50000, dailySpendUsedMinor: 0, mcc: "7995", restrictedMccs: new Set(["7995"]), cardBlocked: false,
    });
    assert.equal(declined.approved, false);
    assert.equal(declined.responseCode, "57");
    // 0200/0210 financial pair
    const wire0200 = sandbox.buildFinancialRequest({ amountMinor: 2500, stan: "000002", transmissionDateTime: "1221000000" });
    assert.equal(decodeIso8583(wire0200).mti, "0200");
    const wire0210 = encodeIso8583({ mti: "0210", fields: { 3: "000000", 4: "000000002500", 7: "1221000000", 11: "000002", 39: "00" } });
    assert.equal(decodeIso8583(wire0210).fields[39], "00");
    // 0400/0410 reversal pair
    const wire0400 = sandbox.buildReversalRequest({ stan: "000003", transmissionDateTime: "1221000000", retrievalReference: "SBX000000001" });
    assert.equal(decodeIso8583(wire0400).mti, "0400");
    const wire0410 = encodeIso8583({ mti: "0410", fields: { 3: "000000", 7: "1221000000", 11: "000003", 39: "00" } });
    assert.equal(decodeIso8583(wire0410).fields[39], "00");
  });

  it("refuses the live card-scheme rail fail-closed", () => {
    const live = new LiveCardSchemeRailAdapter();
    assert.equal(live.requiresOwner, true);
    assert.equal(live.egressPermitted, false);
    assert.equal(live.gate, "VISA-MASTERCARD-SCHEME-BIN-PCI-DSS");
    assert.throws(() => live.processAuthorization(), /VISA-MASTERCARD-SCHEME-BIN-PCI-DSS/);
    assert.throws(() => live.sponsorBin(), /requiresOwner=true/);
  });
});

describe("runtime facade wires domain guards and durable store", () => {
  it("rejects raw PAN, unknown jurisdiction and unapproved actuation; persists across reopen", () => {
    const dir = mkdtempSync(join(process.env.TMPDIR ?? "/tmp", "cardissuing-runtime-"));
    const dbPath = join(dir, "runtime.db");
    try {
      const runtime = createDomainOsdkRuntime({ dbPath });
      // Raw PAN in a non-issuance field -> fail closed.
      const rawPan = runtime.executeAction("intake-cardholder", "VALIDATE_AND_EXECUTE", {
        cardholderId: "ch-raw", jurisdictionIso3: "JPN", bin: "457173", fundingAccountRef: SYNTHETIC_PAN, egressPermitted: false,
      });
      assert.equal(rawPan.ok, false);
      assert.equal(rawPan.reason, "RAW_PAN_REJECTED");
      // Unknown ISO3 jurisdiction -> fail closed.
      const unknownJur = runtime.executeAction("intake-cardholder", "VALIDATE_AND_EXECUTE", {
        cardholderId: "ch-fra", jurisdictionIso3: "FRA", bin: "457173", fundingAccountRef: "fa-1", egressPermitted: false,
      });
      assert.equal(unknownJur.ok, false);
      assert.equal(unknownJur.reason, "UNKNOWN_JURISDICTION");
      // Actuation without bound human approval -> escalate. VALIDATE_ONLY also returns a digest.
      const dry = runtime.executeAction("sponsor-bin-program", "VALIDATE_ONLY", {
        bin: "457173", jurisdictionIso3: "JPN", specBasisRef: "https://example.invalid/spec", egressPermitted: false,
      });
      assert.equal(dry.ok, false);
      assert.equal(dry.escalated, true);
      assert.equal(dry.reason, "PHASE_APPROVAL_REQUIRED");
      assert.match(dry.receipt?.validationDigest ?? "", /^[0-9a-f]{64}$/);
      // Approved actuation persists.
      const sponsorDigest = actuationValidationDigest("bin-sponsor", "457173");
      const sponsored = runtime.executeAction("sponsor-bin-program", "VALIDATE_AND_EXECUTE", {
        bin: "457173", jurisdictionIso3: "JPN", specBasisRef: "https://example.invalid/spec", sponsorStatus: "sponsored", humanApprovalRef: "human-approval-1", egressPermitted: false,
      });
      assert.equal(sponsored.ok, true, JSON.stringify(sponsored));
      runtime.close();
      // Reopen: durable rows and audit chain survive.
      const reopened = createDomainOsdkRuntime({ dbPath });
      assert.ok(reopened.listObjects("BinProgram").length >= 1);
      assert.equal(reopened.verifyAuditChain().ok, true);
      assert.equal(reopened.getJurisdictionCoverage(["JPN", "FRA"]).covered, 1);
      reopened.close();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
