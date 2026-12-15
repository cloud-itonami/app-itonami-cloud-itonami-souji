export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-souji" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-souji-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cleaningrobotdesign" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiSouji" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cleaning Robot Design Ontology" as const;
export const ONTOLOGY_SUMMARY = "Design-only ontology for physical-AI cleaning robot architecture, safety invariants, and simulation governance within the itonami.cloud ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cleaning-robot-design-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RobotDesignProposal": "entityId",
  "MechanicalComponent": "entityId",
  "SafetyInvariant": "entityId",
  "SimulationRun": "entityId",
  "DesignGovernor": "entityId",
  "DesignAdvisor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-design-proposal": {
    "objectType": "RobotDesignProposal",
    "primaryKey": "entityId"
  },
  "validate-safety-gate": {
    "objectType": "SafetyInvariant",
    "primaryKey": "entityId"
  },
  "run-cleaning-simulation": {
    "objectType": "SimulationRun",
    "primaryKey": "entityId"
  },
  "approve-design-proposal": {
    "objectType": "RobotDesignProposal",
    "primaryKey": "entityId"
  },
  "reject-design-proposal": {
    "objectType": "RobotDesignProposal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
