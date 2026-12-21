import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({ apiName: "validationDigest", packageName: "gov", typeHint: "string" });
export const sptExecutionMode = importSharedPropertyType({ apiName: "executionMode", packageName: "gov", typeHint: "string" });
export const sptEgressPermitted = importSharedPropertyType({ apiName: "egressPermitted", packageName: "gov", typeHint: "boolean" });
export const sptGovernanceStatus = importSharedPropertyType({ apiName: "governanceStatus", packageName: "gov", typeHint: "string" });

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: { displayName: "DomainGovernedArtifact", description: "Canonical governed artifact interface imported from west-manifest governance-core." },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCardholderAccount = defineObject({
  apiName: "CardholderAccount",
  displayName: "Cardholder Account",
  pluralDisplayName: "Cardholder Accounts",
  description: "Cardholder intake record for BIN sponsorship and tokenized card issuance. Stores a tokenized cardRef only; a raw PAN is never persisted (ADR-0093).",
  primaryKeyPropertyApiName: "cardholderId",
  titlePropertyApiName: "cardholderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cardholderId: str(), jurisdictionIso3: str(), bin: str(), fundingAccountRef: str(), status: str(), cardRef: str(), cardIssued: bool(), dailySpendUsedMinor: int(), dailyLimitMinor: int(), availableBalanceMinor: int(), creditLimitMinor: int(), fundingVerified: bool(),
    repositoryAnchorId: str(), canonicalTargetId: str(), ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(), updatedAt: ts(),
  },
});

export const objBinProgram = defineObject({
  apiName: "BinProgram",
  displayName: "BIN Program",
  pluralDisplayName: "BIN Programs",
  description: "BIN/range sponsorship program record. Sponsorship is an actuation op and never auto-commits.",
  primaryKeyPropertyApiName: "bin",
  titlePropertyApiName: "bin",
  implementsInterfaces: interfaceMapping,
  properties: {
    bin: str(), jurisdictionIso3: str(), sponsorStatus: str(), specBasisRef: str(),
    repositoryAnchorId: str(), canonicalTargetId: str(), ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(), updatedAt: ts(),
  },
});

export const objIssuedCard = defineObject({
  apiName: "IssuedCard",
  displayName: "Issued Card",
  pluralDisplayName: "Issued Cards",
  description: "Tokenized issued-card record. Holds only the tokenized cardRef and masked reference; raw PAN digits are never stored.",
  primaryKeyPropertyApiName: "cardRef",
  titlePropertyApiName: "cardRef",
  implementsInterfaces: interfaceMapping,
  properties: {
    cardRef: str(), cardholderId: str(), maskedReference: str(), status: str(),
    repositoryAnchorId: str(), canonicalTargetId: str(), ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(), updatedAt: ts(),
  },
});

export const objIssuerAuthorization = defineObject({
  apiName: "IssuerAuthorization",
  displayName: "Issuer Authorization",
  pluralDisplayName: "Issuer Authorizations",
  description: "Issuer authorization decision record (approve/decline) with amount and MCC. Deciding is an actuation op.",
  primaryKeyPropertyApiName: "transactionId",
  titlePropertyApiName: "transactionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transactionId: str(), cardholderId: str(), decision: str(), amountMinor: int(), mcc: str(),
    repositoryAnchorId: str(), canonicalTargetId: str(), ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(), updatedAt: ts(),
  },
});

export const objDisputeInitiation = defineObject({
  apiName: "DisputeInitiation",
  displayName: "Dispute Initiation",
  pluralDisplayName: "Dispute Initiations",
  description: "Issuer dispute initiation record against an approved authorization. Initiating is an actuation op.",
  primaryKeyPropertyApiName: "transactionId",
  titlePropertyApiName: "transactionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transactionId: str(), reason: str(), status: str(),
    repositoryAnchorId: str(), canonicalTargetId: str(), ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(), updatedAt: ts(),
  },
});

export const objCardLifecycleEvent = defineObject({
  apiName: "CardLifecycleEvent",
  displayName: "Card Lifecycle Event",
  pluralDisplayName: "Card Lifecycle Events",
  description: "Lifecycle transition history (activate/block/reissue/close) for an issued tokenized card.",
  primaryKeyPropertyApiName: "lifecycleEventId",
  titlePropertyApiName: "lifecycleEventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lifecycleEventId: str(), cardholderId: str(), event: str(), fromStatus: str(), toStatus: str(),
    repositoryAnchorId: str(), canonicalTargetId: str(), ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(), updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entries",
  description: "Hash-chained audit ledger entry (SHA-256 chain over the durable SQLite audit_ledger).",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(), action: str(), subject: str(), payloadDigest: str(), prevHash: str(), entryHash: str(),
    repositoryAnchorId: str(), canonicalTargetId: str(), ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(), updatedAt: ts(),
  },
});

export const linkCardholderToIssuedCards = defineLink({
  apiName: "cardholderToIssuedCards",
  one: { object: objCardholderAccount, metadata: { apiName: "issuedCards", displayName: "issuedCards", pluralDisplayName: "issuedCards", visibility: "NORMAL" } },
  toMany: { object: objIssuedCard, metadata: { apiName: "cardholder", displayName: "cardholder", pluralDisplayName: "cardholder", visibility: "NORMAL" } },
  manyForeignKeyProperty: "cardholderId",
});

export const linkCardholderToAuthorizations = defineLink({
  apiName: "cardholderToAuthorizations",
  one: { object: objCardholderAccount, metadata: { apiName: "authorizations", displayName: "authorizations", pluralDisplayName: "authorizations", visibility: "NORMAL" } },
  toMany: { object: objIssuerAuthorization, metadata: { apiName: "cardholder", displayName: "cardholder", pluralDisplayName: "cardholder", visibility: "NORMAL" } },
  manyForeignKeyProperty: "cardholderId",
});

export const linkCardholderToLifecycleEvents = defineLink({
  apiName: "cardholderToLifecycleEvents",
  one: { object: objCardholderAccount, metadata: { apiName: "lifecycleEvents", displayName: "lifecycleEvents", pluralDisplayName: "lifecycleEvents", visibility: "NORMAL" } },
  toMany: { object: objCardLifecycleEvent, metadata: { apiName: "cardholder", displayName: "cardholder", pluralDisplayName: "cardholder", visibility: "NORMAL" } },
  manyForeignKeyProperty: "cardholderId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "cardIssuingToRepositoryAnchor",
  one: { object: extRepositoryAnchor as unknown as ObjectType, metadata: { apiName: "cardIssuingGovernedRecords", displayName: "cardIssuingGovernedRecords", pluralDisplayName: "cardIssuingGovernedRecords", visibility: "NORMAL" } },
  toMany: { object: objCardholderAccount, metadata: { apiName: "repositoryAnchor", displayName: "repositoryAnchor", pluralDisplayName: "repositoryAnchor", visibility: "NORMAL" } },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "cardIssuingToCanonicalParent",
  one: { object: extCanonicalParent as unknown as ObjectType, metadata: { apiName: "cardIssuingDomainItems", displayName: "cardIssuingDomainItems", pluralDisplayName: "cardIssuingDomainItems", visibility: "NORMAL" } },
  toMany: { object: objCardholderAccount, metadata: { apiName: "canonicalDomain", displayName: "canonicalDomain", pluralDisplayName: "canonicalDomain", visibility: "NORMAL" } },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIntakeCardholder = defineCreateObjectAction({
  objectType: objCardholderAccount,
  apiName: "intake-cardholder",
  displayName: "Intake Cardholder",
  description: "Intake a cardholder account for BIN sponsorship. Intake never sets a card reference or issued status.",
  status: "active",
  parameterConfiguration: { cardholderId: reqStr(), jurisdictionIso3: reqStr(), bin: reqStr(), fundingAccountRef: reqStr(), fundingVerified: reqBool(), egressPermitted: reqBool(), executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]), validationDigest: reqStr(), governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]), createdAt: reqTs() },
});

export const actionAssessBinJurisdiction = defineCreateObjectAction({
  objectType: objBinProgram,
  apiName: "assess-bin-jurisdiction",
  displayName: "Assess BIN Jurisdiction",
  description: "Assess a BIN jurisdiction against the G2 regulatory catalog. Unknown ISO3 codes fail closed.",
  status: "active",
  parameterConfiguration: { bin: reqStr(), jurisdictionIso3: reqStr(), specBasisRef: reqStr(), egressPermitted: reqBool(), executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]), validationDigest: reqStr(), governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]), createdAt: reqTs() },
});

export const actionScreenKycSanctions = defineCreateObjectAction({
  objectType: objIssuerAuthorization,
  apiName: "screen-kyc-sanctions",
  displayName: "Screen KYC Sanctions",
  description: "Record a sanctions/KYC screening verdict (clear/hit). An unresolved hit blocks issuance and authorization.",
  status: "active",
  parameterConfiguration: { transactionId: reqStr(), cardholderId: reqStr(), decision: reqChoice(["clear", "hit"]), amountMinor: reqInt(), mcc: reqStr(), egressPermitted: reqBool(), executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]), validationDigest: reqStr(), governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]), createdAt: reqTs() },
});

export const actionSponsorBinProgram = defineCreateObjectAction({
  objectType: objBinProgram,
  apiName: "sponsor-bin-program",
  displayName: "Sponsor BIN Program",
  description: "ACTUATION: sponsor a BIN program. Requires a human approval receipt bound to the validationDigest; never auto-commits.",
  status: "active",
  parameterConfiguration: { bin: reqStr(), jurisdictionIso3: reqStr(), specBasisRef: reqStr(), sponsorStatus: reqChoice(["sponsored", "pending"]), humanApprovalRef: reqStr(), egressPermitted: reqBool(), executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]), validationDigest: reqStr(), governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]), createdAt: reqTs() },
});

export const actionIssueTokenizedCard = defineCreateObjectAction({
  objectType: objIssuedCard,
  apiName: "issue-tokenized-card",
  displayName: "Issue Tokenized Card",
  description: "ACTUATION: issue a tokenized card. Only the tokenized cardRef is stored; the synthetic PAN is Luhn-checked and discarded. Requires human approval.",
  status: "active",
  parameterConfiguration: { cardRef: reqStr(), cardholderId: reqStr(), maskedReference: reqStr(), status: reqChoice(["issued"]), humanApprovalRef: reqStr(), egressPermitted: reqBool(), executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]), validationDigest: reqStr(), governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]), createdAt: reqTs() },
});

export const actionDecideAuthorization = defineCreateObjectAction({
  objectType: objIssuerAuthorization,
  apiName: "decide-authorization",
  displayName: "Decide Authorization",
  description: "ACTUATION: record an issuer authorization decision. Requires a human approval receipt; never auto-commits.",
  status: "active",
  parameterConfiguration: { transactionId: reqStr(), cardholderId: reqStr(), decision: reqChoice(["approve", "decline"]), amountMinor: reqInt(), mcc: reqStr(), humanApprovalRef: reqStr(), egressPermitted: reqBool(), executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]), validationDigest: reqStr(), governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]), createdAt: reqTs() },
});

export const actionTransitionCardLifecycle = defineCreateObjectAction({
  objectType: objCardLifecycleEvent,
  apiName: "transition-card-lifecycle",
  displayName: "Transition Card Lifecycle",
  description: "ACTUATION: apply a card lifecycle transition (activate/block/reissue/close). Requires human approval.",
  status: "active",
  parameterConfiguration: { lifecycleEventId: reqStr(), cardholderId: reqStr(), event: reqChoice(["activate", "block", "reissue", "close"]), fromStatus: reqStr(), toStatus: reqStr(), humanApprovalRef: reqStr(), egressPermitted: reqBool(), executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]), validationDigest: reqStr(), governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]), createdAt: reqTs() },
});

export const actionInitiateIssuerDispute = defineCreateObjectAction({
  objectType: objDisputeInitiation,
  apiName: "initiate-issuer-dispute",
  displayName: "Initiate Issuer Dispute",
  description: "ACTUATION: initiate an issuer dispute against an approved authorization. Requires human approval.",
  status: "active",
  parameterConfiguration: { transactionId: reqStr(), reason: reqStr(), status: reqChoice(["initiated"]), humanApprovalRef: reqStr(), egressPermitted: reqBool(), executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]), validationDigest: reqStr(), governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]), createdAt: reqTs() },
});
