export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9214" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-921-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gardenhorticulturalsitescheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9214" as const;
export const ONTOLOGY_DISPLAY_NAME = "Garden & Horticultural Site Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 9214 garden and horticultural labourer site scheduling, crew management, supply coordination, and governor-gated decision governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/garden-horticultural-site-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GardenSite": "siteId",
  "CrewMember": "crewId",
  "WorkTask": "taskId",
  "SupplyOrder": "orderId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-site": {
    "objectType": "GardenSite",
    "primaryKey": "siteId"
  },
  "schedule-work-task": {
    "objectType": "WorkTask",
    "primaryKey": "taskId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "submit-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
