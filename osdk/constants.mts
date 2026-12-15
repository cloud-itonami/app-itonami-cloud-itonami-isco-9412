export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9412" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-941-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kitchensupportpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9412" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kitchen Support Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 9412 (Kitchen Helpers) covering dishwashing tasks, food-safety records, cleaning equipment, and governor-gated actor decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kitchen-support-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DishwashingTask": "taskId",
  "FoodSafetyRecord": "recordId",
  "CleaningEquipment": "equipmentId",
  "GovernorDecision": "decisionId",
  "PracticeActorSession": "sessionId",
  "KitchenAdvisorOpinion": "opinionId"
} as const;
export const ACTION_BINDINGS = {
  "complete-dishwashing-task": {
    "objectType": "DishwashingTask",
    "primaryKey": "taskId"
  },
  "log-food-safety-inspection": {
    "objectType": "FoodSafetyRecord",
    "primaryKey": "recordId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "open-practice-actor-session": {
    "objectType": "PracticeActorSession",
    "primaryKey": "sessionId"
  },
  "register-cleaning-equipment": {
    "objectType": "CleaningEquipment",
    "primaryKey": "equipmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
