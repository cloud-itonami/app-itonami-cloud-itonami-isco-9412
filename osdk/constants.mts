export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9412" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-941-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco9412" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9412" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-9412 Canonical Taxonomy" as const;
export const ONTOLOGY_SUMMARY = "ISCO-9412: cloud-itonami-isco-9412" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.BunruiTaikeiScheme" as const;
export const CANONICAL_PARENT_INTERFACE = "oac.ShokugyoGyoseiBunrui" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.BunruiTaikeiScheme)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "isco9412ToRepositoryAnchor",
    "fromObject": "Isco9412SchemeEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "isco9412ToCanonicalParent",
    "fromObject": "Isco9412SchemeEntry",
    "targetObject": "oac.BunruiTaikeiScheme",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-9412-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Isco9412SchemeEntry": "schemeEntryId",
  "Isco9412ConceptNode": "conceptNodeId",
  "Isco9412CrosswalkEdge": "crosswalkEdgeId",
  "Isco9412Receipt": "receiptId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-taxonomy-scheme": {
    "objectType": "Isco9412SchemeEntry",
    "primaryKey": "schemeEntryId"
  },
  "register-concept-node": {
    "objectType": "Isco9412ConceptNode",
    "primaryKey": "conceptNodeId"
  },
  "record-crosswalk-edge": {
    "objectType": "Isco9412CrosswalkEdge",
    "primaryKey": "crosswalkEdgeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
