export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-card-issuing" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-card-iss-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cardissuing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCardIssuing" as const;
export const ONTOLOGY_DISPLAY_NAME = "Card Issuing Domain" as const;
export const ONTOLOGY_SUMMARY = "Card issuing domain ontology: BIN sponsorship, tokenized card issuance, issuer authorization, lifecycle and dispute initiation under the cardissuing governor/phase invariants." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  { "apiName": "cardIssuingToRepositoryAnchor", "fromObject": "CardholderAccount", "targetObject": "gov.RepositoryAnchor", "targetOntology": "west-manifest.governance-core", "foreignKey": "repositoryAnchorId" },
  { "apiName": "cardIssuingToCanonicalParent", "fromObject": "CardholderAccount", "targetObject": "oac.SekaiShushuDomain", "targetOntology": "itonami.oac.keisan.shushu", "foreignKey": "canonicalTargetId" }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/card-issuing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CardholderAccount": "cardholderId",
  "BinProgram": "bin",
  "IssuedCard": "cardRef",
  "IssuerAuthorization": "transactionId",
  "DisputeInitiation": "transactionId",
  "CardLifecycleEvent": "lifecycleEventId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "intake-cardholder": { "objectType": "CardholderAccount", "primaryKey": "cardholderId" },
  "assess-bin-jurisdiction": { "objectType": "BinProgram", "primaryKey": "bin" },
  "screen-kyc-sanctions": { "objectType": "IssuerAuthorization", "primaryKey": "transactionId" },
  "sponsor-bin-program": { "objectType": "BinProgram", "primaryKey": "bin" },
  "issue-tokenized-card": { "objectType": "IssuedCard", "primaryKey": "cardRef" },
  "decide-authorization": { "objectType": "IssuerAuthorization", "primaryKey": "transactionId" },
  "transition-card-lifecycle": { "objectType": "CardLifecycleEvent", "primaryKey": "lifecycleEventId" },
  "initiate-issuer-dispute": { "objectType": "DisputeInitiation", "primaryKey": "transactionId" }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
