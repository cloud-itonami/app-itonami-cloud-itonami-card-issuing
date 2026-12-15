import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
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
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-card-issuing under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCardProgram = defineObject({
  apiName: "CardProgram",
  displayName: "Card Issuing Program",
  pluralDisplayName: "Card Issuing Programs",
  description: "A licensed card-issuing program managed by an issuer bank or EMI, encompassing BIN ranges, product rules, and regulatory obligations.",
  primaryKeyPropertyApiName: "programId",
  titlePropertyApiName: "programId",
  implementsInterfaces: interfaceMapping,
  properties: {
    programId: str(),
    programName: str(),
    issuerBinRange: str(),
    cardBrand: str(),
    regulatoryJurisdiction: str(),
    isActive: bool(),
    sponsorshipId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCardholderAccount = defineObject({
  apiName: "CardholderAccount",
  displayName: "Cardholder Account",
  pluralDisplayName: "Cardholder Accounts",
  description: "A provisioned cardholder account linked to a card program, representing the issuer-side relationship with an individual or entity.",
  primaryKeyPropertyApiName: "accountId",
  titlePropertyApiName: "accountId",
  implementsInterfaces: interfaceMapping,
  properties: {
    accountId: str(),
    holderName: str(),
    kycStatus: str(),
    creditLimitAmount: dbl(),
    accountOpenedAt: ts(),
    isDormant: bool(),
    programId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIssuedCard = defineObject({
  apiName: "IssuedCard",
  displayName: "Issued Card",
  pluralDisplayName: "Issued Cards",
  description: "A physical or virtual card issued to a cardholder account, tracking its lifecycle from issuance through activation, renewal, and closure.",
  primaryKeyPropertyApiName: "cardId",
  titlePropertyApiName: "cardId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cardId: str(),
    maskedPan: str(),
    cardState: str(),
    expiryDate: ts(),
    issuanceChannel: str(),
    issuedAt: ts(),
    accountId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthorizationPolicy = defineObject({
  apiName: "AuthorizationPolicy",
  displayName: "Authorization Decision Policy",
  pluralDisplayName: "Authorization Decision Policys",
  description: "Issuer-side real-time authorization decision rules governing transaction approval or denial for cards in this program.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyVersion: int(),
    maxTransactionAmount: dbl(),
    velocityThreshold: int(),
    geoRestrictionEnabled: bool(),
    lastUpdated: ts(),
    programId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisputeCase = defineObject({
  apiName: "DisputeCase",
  displayName: "Dispute / Chargeback Case",
  pluralDisplayName: "Dispute / Chargeback Cases",
  description: "An issuer-initiated dispute or chargeback case filed against a cardholder transaction, tracking resolution through the card network.",
  primaryKeyPropertyApiName: "disputeId",
  titlePropertyApiName: "disputeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    disputeId: str(),
    disputeReasonCode: str(),
    disputedAmount: dbl(),
    disputeStatus: str(),
    filedAt: ts(),
    resolvedAt: ts(),
    cardId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBinSponsorship = defineObject({
  apiName: "BinSponsorship",
  displayName: "BIN Range Sponsorship",
  pluralDisplayName: "BIN Range Sponsorships",
  description: "A sponsorship agreement between a card network and an issuer for a specific BIN range, governing program authorization and compliance.",
  primaryKeyPropertyApiName: "sponsorshipId",
  titlePropertyApiName: "sponsorshipId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sponsorshipId: str(),
    networkName: str(),
    binRange: str(),
    sponsorshipExpiry: ts(),
    complianceScore: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProgramHasCardholderAccounts = defineLink({
  apiName: "programHasCardholderAccounts",
  one: {
    object: objCardProgram,
    metadata: {
      apiName: "cardholderAccounts",
      displayName: "cardholderAccounts",
      pluralDisplayName: "cardholderAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCardholderAccount,
    metadata: {
      apiName: "issuingProgram",
      displayName: "issuingProgram",
      pluralDisplayName: "issuingProgram",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "programId",
});

export const linkCardholderAccountHasIssuedCards = defineLink({
  apiName: "cardholderAccountHasIssuedCards",
  one: {
    object: objCardholderAccount,
    metadata: {
      apiName: "issuedCards",
      displayName: "issuedCards",
      pluralDisplayName: "issuedCards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssuedCard,
    metadata: {
      apiName: "holderAccount",
      displayName: "holderAccount",
      pluralDisplayName: "holderAccount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "accountId",
});

export const linkProgramHasAuthorizationPolicy = defineLink({
  apiName: "programHasAuthorizationPolicy",
  one: {
    object: objCardProgram,
    metadata: {
      apiName: "authorizationPolicies",
      displayName: "authorizationPolicies",
      pluralDisplayName: "authorizationPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorizationPolicy,
    metadata: {
      apiName: "governingProgram",
      displayName: "governingProgram",
      pluralDisplayName: "governingProgram",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "programId",
});

export const linkIssuedCardHasDisputeCases = defineLink({
  apiName: "issuedCardHasDisputeCases",
  one: {
    object: objIssuedCard,
    metadata: {
      apiName: "disputeCases",
      displayName: "disputeCases",
      pluralDisplayName: "disputeCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisputeCase,
    metadata: {
      apiName: "relatedCard",
      displayName: "relatedCard",
      pluralDisplayName: "relatedCard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cardId",
});

export const linkBinSponsorshipCoversProgram = defineLink({
  apiName: "binSponsorshipCoversProgram",
  one: {
    object: objBinSponsorship,
    metadata: {
      apiName: "coveredPrograms",
      displayName: "coveredPrograms",
      pluralDisplayName: "coveredPrograms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCardProgram,
    metadata: {
      apiName: "sponsoringAgreement",
      displayName: "sponsoringAgreement",
      pluralDisplayName: "sponsoringAgreement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sponsorshipId",
});

export const actionProvisionCardholderAccount = defineCreateObjectAction({
  objectType: objCardholderAccount,
  apiName: "provision-cardholder-account",
  displayName: "Provision Cardholder Account",
  description: "Create and provision a new cardholder account under a card program, including KYC verification and credit limit assignment.",
  status: "active",
  parameterConfiguration: {
    accountId: reqStr(),
    holderName: reqStr(),
    kycStatus: reqStr(),
    creditLimitAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCardToHolder = defineCreateObjectAction({
  objectType: objIssuedCard,
  apiName: "issue-card-to-holder",
  displayName: "Issue Card to Holder",
  description: "Issue a new physical or virtual card to an existing cardholder account, assigning a PAN from the program's BIN range.",
  status: "active",
  parameterConfiguration: {
    cardId: reqStr(),
    maskedPan: reqStr(),
    cardState: reqStr(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateAuthorizationPolicy = defineCreateObjectAction({
  objectType: objAuthorizationPolicy,
  apiName: "update-authorization-policy",
  displayName: "Update Authorization Policy",
  description: "Modify issuer-side real-time authorization decision rules including transaction limits, velocity thresholds, and geographic restrictions.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyVersion: reqInt(),
    maxTransactionAmount: reqDbl(),
    velocityThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileDisputeCase = defineCreateObjectAction({
  objectType: objDisputeCase,
  apiName: "file-dispute-case",
  displayName: "File Dispute Case",
  description: "Initiate an issuer-side dispute or chargeback case against a cardholder transaction with the appropriate network reason code.",
  status: "active",
  parameterConfiguration: {
    disputeId: reqStr(),
    disputeReasonCode: reqStr(),
    disputedAmount: reqDbl(),
    disputeStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateBinSponsorship = defineCreateObjectAction({
  objectType: objBinSponsorship,
  apiName: "activate-bin-sponsorship",
  displayName: "Activate BIN Sponsorship",
  description: "Activate or renew a BIN range sponsorship agreement with a card network for a specific issuing program.",
  status: "active",
  parameterConfiguration: {
    sponsorshipId: reqStr(),
    networkName: reqStr(),
    binRange: reqStr(),
    sponsorshipExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
