export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-lbn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.lebanonmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Lbn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Lebanon Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Lebanese public-sector market-entry, procurement compliance, and beneficial-ownership disclosure obligations under PPA Law 244/2021 and the Commercial Registry framework." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lebanon-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MudakhilEntity": "entityId",
  "MushtriBeneficiary": "beneficiaryId",
  "MunafaqahProcurement": "procurementId",
  "QanunStatute": "statuteId",
  "IdaraAuthority": "authorityId",
  "MarhalahPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MudakhilEntity",
    "primaryKey": "entityId"
  },
  "disclose-beneficial-owner": {
    "objectType": "MushtriBeneficiary",
    "primaryKey": "beneficiaryId"
  },
  "advance-procurement-phase": {
    "objectType": "MunafaqahProcurement",
    "primaryKey": "procurementId"
  },
  "validate-statute-currency": {
    "objectType": "QanunStatute",
    "primaryKey": "statuteId"
  },
  "flag-undisclosed-ownership": {
    "objectType": "MushtriBeneficiary",
    "primaryKey": "beneficiaryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
