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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-souji under ADR-2608130100 and ADR-0093.",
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

export const objRobotDesignProposal = defineObject({
  apiName: "RobotDesignProposal",
  displayName: "Robot Design Proposal",
  pluralDisplayName: "Robot Design Proposals",
  description: "A proposed mechanical and electronic architecture for a cleaning robot, including component selections and integration rationale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    title: str(),
    status: str(),
    estimatedCost: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMechanicalComponent = defineObject({
  apiName: "MechanicalComponent",
  displayName: "Mechanical Component",
  pluralDisplayName: "Mechanical Components",
  description: "A selectable physical component (brush, vacuum, wheel, sensor, battery) used in robot design proposals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentId: str(),
    category: str(),
    name: str(),
    unitCost: dbl(),
    massGrams: dbl(),
    powerWatts: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyInvariant = defineObject({
  apiName: "SafetyInvariant",
  displayName: "Safety Invariant",
  pluralDisplayName: "Safety Invariants",
  description: "A permanent structural safety gate that must never be removed or bypassed, such as child/pet contact stop or sharp-object detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invariantId: str(),
    ruleDescription: str(),
    severity: str(),
    isPermanent: bool(),
    enforcedSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationRun = defineObject({
  apiName: "SimulationRun",
  displayName: "Simulation Run",
  pluralDisplayName: "Simulation Runs",
  description: "A virtual cleaning simulation session evaluating floor coverage, obstacle avoidance, and battery endurance under defined conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    floorAreaSquareMeters: dbl(),
    obstacleCount: int(),
    batteryCapacityMah: int(),
    coveragePercent: dbl(),
    avoidanceRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignGovernor = defineObject({
  apiName: "DesignGovernor",
  displayName: "Design Governor",
  pluralDisplayName: "Design Governors",
  description: "The governance actor responsible for safety and cost gating on design proposals. Operates in propose-only mode with no physical actuation authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorId: str(),
    displayName: str(),
    effectMode: str(),
    lastGateDecision: str(),
    lastGateAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignAdvisor = defineObject({
  apiName: "DesignAdvisor",
  displayName: "Design Advisor",
  pluralDisplayName: "Design Advisors",
  description: "The advisory actor that proposes mechanical component selections and integration strategies for cleaning robot designs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advisorId: str(),
    displayName: str(),
    specialization: str(),
    proposalsSubmitted: int(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalContainsComponent = defineLink({
  apiName: "proposalContainsComponent",
  one: {
    object: objRobotDesignProposal,
    metadata: {
      apiName: "selectedComponents",
      displayName: "selectedComponents",
      pluralDisplayName: "selectedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMechanicalComponent,
    metadata: {
      apiName: "containingProposal",
      displayName: "containingProposal",
      pluralDisplayName: "containingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalValidatedByGovernor = defineLink({
  apiName: "proposalValidatedByGovernor",
  one: {
    object: objRobotDesignProposal,
    metadata: {
      apiName: "governedProposals",
      displayName: "governedProposals",
      pluralDisplayName: "governedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignGovernor,
    metadata: {
      apiName: "governingProposal",
      displayName: "governingProposal",
      pluralDisplayName: "governingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalSimulatedByRun = defineLink({
  apiName: "proposalSimulatedByRun",
  one: {
    object: objRobotDesignProposal,
    metadata: {
      apiName: "simulationRuns",
      displayName: "simulationRuns",
      pluralDisplayName: "simulationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimulationRun,
    metadata: {
      apiName: "simulatedProposal",
      displayName: "simulatedProposal",
      pluralDisplayName: "simulatedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalProposedByAdvisor = defineLink({
  apiName: "proposalProposedByAdvisor",
  one: {
    object: objRobotDesignProposal,
    metadata: {
      apiName: "advisedProposals",
      displayName: "advisedProposals",
      pluralDisplayName: "advisedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignAdvisor,
    metadata: {
      apiName: "proposingAdvisor",
      displayName: "proposingAdvisor",
      pluralDisplayName: "proposingAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalEnforcesSafetyInvariant = defineLink({
  apiName: "proposalEnforcesSafetyInvariant",
  one: {
    object: objRobotDesignProposal,
    metadata: {
      apiName: "enforcedInvariants",
      displayName: "enforcedInvariants",
      pluralDisplayName: "enforcedInvariants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyInvariant,
    metadata: {
      apiName: "enforcingProposal",
      displayName: "enforcingProposal",
      pluralDisplayName: "enforcingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitDesignProposal = defineCreateObjectAction({
  objectType: objRobotDesignProposal,
  apiName: "submit-design-proposal",
  displayName: "Submit Design Proposal",
  description: "Creates a new design proposal from advisor-selected components and sets status to submitted for governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    title: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateSafetyGate = defineCreateObjectAction({
  objectType: objSafetyInvariant,
  apiName: "validate-safety-gate",
  displayName: "Validate Safety Gate",
  description: "Runs the permanent safety invariant check against a proposal to confirm no structural safety gate has been removed or bypassed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invariantId: reqStr(),
    ruleDescription: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunCleaningSimulation = defineCreateObjectAction({
  objectType: objSimulationRun,
  apiName: "run-cleaning-simulation",
  displayName: "Run Cleaning Simulation",
  description: "Initiates a virtual cleaning simulation for a given design proposal, evaluating coverage, avoidance, and battery endurance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    floorAreaSquareMeters: reqDbl(),
    obstacleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDesignProposal = defineCreateObjectAction({
  objectType: objRobotDesignProposal,
  apiName: "approve-design-proposal",
  displayName: "Approve Design Proposal",
  description: "Records the governor's approval decision on a design proposal after safety and cost gating checks pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    title: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectDesignProposal = defineCreateObjectAction({
  objectType: objRobotDesignProposal,
  apiName: "reject-design-proposal",
  displayName: "Reject Design Proposal",
  description: "Records the governor's rejection decision with rationale when a proposal fails safety or cost gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    title: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
