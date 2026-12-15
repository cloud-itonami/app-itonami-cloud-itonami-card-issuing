export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-card-issuing" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-card-iss-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cardissuingprogram" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCardIssuing" as const;
export const ONTOLOGY_DISPLAY_NAME = "Card Issuing Program Ontology" as const;
export const ONTOLOGY_SUMMARY = "Issuer-side ontology for card program management covering BIN sponsorship, cardholder provisioning, authorization policy, card lifecycle, and dispute initiation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/card-issuing-program-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CardProgram": "programId",
  "CardholderAccount": "accountId",
  "IssuedCard": "cardId",
  "AuthorizationPolicy": "policyId",
  "DisputeCase": "disputeId",
  "BinSponsorship": "sponsorshipId"
} as const;
export const ACTION_BINDINGS = {
  "provision-cardholder-account": {
    "objectType": "CardholderAccount",
    "primaryKey": "accountId"
  },
  "issue-card-to-holder": {
    "objectType": "IssuedCard",
    "primaryKey": "cardId"
  },
  "update-authorization-policy": {
    "objectType": "AuthorizationPolicy",
    "primaryKey": "policyId"
  },
  "file-dispute-case": {
    "objectType": "DisputeCase",
    "primaryKey": "disputeId"
  },
  "activate-bin-sponsorship": {
    "objectType": "BinSponsorship",
    "primaryKey": "sponsorshipId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
