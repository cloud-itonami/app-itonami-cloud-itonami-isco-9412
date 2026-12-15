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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9412 under ADR-2608130100 and ADR-0093.",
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

export const objDishwashingTask = defineObject({
  apiName: "DishwashingTask",
  displayName: "Dishwashing Task",
  pluralDisplayName: "Dishwashing Tasks",
  description: "A single dishwashing or cleaning job assigned to the kitchen-support robot or human worker.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskCategory: str(),
    priorityLevel: int(),
    estimatedDurationMinutes: int(),
    isCompleted: bool(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodSafetyRecord = defineObject({
  apiName: "FoodSafetyRecord",
  displayName: "Food Safety Record",
  pluralDisplayName: "Food Safety Records",
  description: "An auditable record of temperature checks, hygiene inspections, or contamination events.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    inspectionType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    isCompliant: bool(),
    recordedAt: ts(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningEquipment = defineObject({
  apiName: "CleaningEquipment",
  displayName: "Cleaning Equipment",
  pluralDisplayName: "Cleaning Equipments",
  description: "A piece of kitchen cleaning or dishwashing equipment tracked for maintenance and usage.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentName: str(),
    equipmentType: str(),
    lastMaintenanceAt: ts(),
    isOperational: bool(),
    usageHours: dbl(),
    taskId: str(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the KitchenSupportGovernor during the :govern state-graph node.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    confidenceScore: dbl(),
    isHardInvariant: bool(),
    rationale: str(),
    decidedAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeActorSession = defineObject({
  apiName: "PracticeActorSession",
  displayName: "Practice Actor Session",
  pluralDisplayName: "Practice Actor Sessions",
  description: "A single execution session of the KitchenSupportPracticeActor state graph (intake → advise → govern → decide → commit).",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    currentState: str(),
    isApproved: bool(),
    escalationCount: int(),
    openedAt: ts(),
    closedAt: ts(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKitchenAdvisorOpinion = defineObject({
  apiName: "KitchenAdvisorOpinion",
  displayName: "Kitchen Advisor Opinion",
  pluralDisplayName: "Kitchen Advisor Opinions",
  description: "An advisory opinion generated by the KitchenAdvisor during the :advise state-graph node.",
  primaryKeyPropertyApiName: "opinionId",
  titlePropertyApiName: "opinionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    opinionId: str(),
    recommendation: str(),
    riskAssessment: dbl(),
    suggestedTaskId: str(),
    generatedAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTaskAssignedToSession = defineLink({
  apiName: "taskAssignedToSession",
  one: {
    object: objDishwashingTask,
    metadata: {
      apiName: "practiceActorSessions",
      displayName: "practiceActorSessions",
      pluralDisplayName: "practiceActorSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPracticeActorSession,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkSessionProducedDecision = defineLink({
  apiName: "sessionProducedDecision",
  one: {
    object: objPracticeActorSession,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "producingSession",
      displayName: "producingSession",
      pluralDisplayName: "producingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionReceivedAdvice = defineLink({
  apiName: "sessionReceivedAdvice",
  one: {
    object: objPracticeActorSession,
    metadata: {
      apiName: "advisorOpinions",
      displayName: "advisorOpinions",
      pluralDisplayName: "advisorOpinions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKitchenAdvisorOpinion,
    metadata: {
      apiName: "receivingSession",
      displayName: "receivingSession",
      pluralDisplayName: "receivingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkTaskUsesEquipment = defineLink({
  apiName: "taskUsesEquipment",
  one: {
    object: objDishwashingTask,
    metadata: {
      apiName: "cleaningEquipments",
      displayName: "cleaningEquipments",
      pluralDisplayName: "cleaningEquipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningEquipment,
    metadata: {
      apiName: "usedByTasks",
      displayName: "usedByTasks",
      pluralDisplayName: "usedByTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkEquipmentInspectedByRecord = defineLink({
  apiName: "equipmentInspectedByRecord",
  one: {
    object: objFoodSafetyRecord,
    metadata: {
      apiName: "cleaningEquipments",
      displayName: "cleaningEquipments",
      pluralDisplayName: "cleaningEquipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningEquipment,
    metadata: {
      apiName: "inspectingRecords",
      displayName: "inspectingRecords",
      pluralDisplayName: "inspectingRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const actionCompleteDishwashingTask = defineCreateObjectAction({
  objectType: objDishwashingTask,
  apiName: "complete-dishwashing-task",
  displayName: "Complete Dishwashing Task",
  description: "Marks a dishwashing task as completed and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskCategory: reqStr(),
    priorityLevel: reqInt(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogFoodSafetyInspection = defineCreateObjectAction({
  objectType: objFoodSafetyRecord,
  apiName: "log-food-safety-inspection",
  displayName: "Log Food Safety Inspection",
  description: "Creates a new food-safety inspection record with measured value and compliance status.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    inspectionType: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Flags a governor decision for human-in-the-loop review when the escalation threshold is exceeded.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    confidenceScore: reqDbl(),
    isHardInvariant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenPracticeActorSession = defineCreateObjectAction({
  objectType: objPracticeActorSession,
  apiName: "open-practice-actor-session",
  displayName: "Open Practice Actor Session",
  description: "Initiates a new KitchenSupportPracticeActor state-graph session at the :intake node.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    currentState: reqStr(),
    isApproved: reqBool(),
    escalationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCleaningEquipment = defineCreateObjectAction({
  objectType: objCleaningEquipment,
  apiName: "register-cleaning-equipment",
  displayName: "Register Cleaning Equipment",
  description: "Adds a new piece of kitchen cleaning equipment to the ontology with initial operational status.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    equipmentName: reqStr(),
    equipmentType: reqStr(),
    lastMaintenanceAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
