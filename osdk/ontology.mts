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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0990 under ADR-2608130100 and ADR-0093.",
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

export const objServiceOrder = defineObject({
  apiName: "ServiceOrder",
  displayName: "Service Order",
  pluralDisplayName: "Service Orders",
  description: "A contractor-side service order received from a mine operator requesting support activities (ISIC-08 0990). Tracks intake, verification status, and scope boundaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    operatorSiteId: str(),
    serviceCategory: str(),
    requestedStart: ts(),
    requestedEnd: ts(),
    verificationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewDispatch = defineObject({
  apiName: "CrewDispatch",
  displayName: "Crew Dispatch",
  pluralDisplayName: "Crew Dispatchs",
  description: "A scheduled dispatch of contractor crew to a service order site. Tracks crew assignment, scheduling, and dispatch confirmation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchCode: str(),
    crewId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    dispatchStatus: str(),
    crewCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteLogistics = defineObject({
  apiName: "SiteLogistics",
  displayName: "Site Logistics",
  pluralDisplayName: "Site Logisticses",
  description: "A logistics coordination record for transport, crew movement, or supply delivery to a contractor service site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logisticsCode: str(),
    transportMode: str(),
    originFacility: str(),
    destinationSite: str(),
    cargoWeightKg: dbl(),
    logisticsStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncident = defineObject({
  apiName: "SafetyIncident",
  displayName: "Safety Incident",
  pluralDisplayName: "Safety Incidents",
  description: "A contractor-side safety incident log. All incidents are escalated to human review; no automated resolution is permitted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentCode: str(),
    incidentType: str(),
    siteId: str(),
    reportedBy: str(),
    incidentTime: ts(),
    escalatedToHuman: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewTeam = defineObject({
  apiName: "CrewTeam",
  displayName: "Crew Team",
  pluralDisplayName: "Crew Teams",
  description: "A contractor crew team available for dispatch scheduling. Tracks team composition, certifications, and availability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    teamCode: str(),
    teamName: str(),
    certificationLevel: str(),
    maxPersonnel: int(),
    currentAvailability: bool(),
    lastSafetyAudit: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governor-gated decision point in the contractor coordination pipeline. Records whether an action was approved or blocked by the mining-services-governor, enforcing the contractor",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateCode: str(),
    gateType: str(),
    decision: str(),
    blockedReason: str(),
    governorId: str(),
    decisionTime: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceOrderHasDispatch = defineLink({
  apiName: "serviceOrderHasDispatch",
  one: {
    object: objServiceOrder,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewDispatch,
    metadata: {
      apiName: "serviceOrder",
      displayName: "serviceOrder",
      pluralDisplayName: "serviceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewDispatchAssignedToTeam = defineLink({
  apiName: "crewDispatchAssignedToTeam",
  one: {
    object: objCrewDispatch,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewTeam,
    metadata: {
      apiName: "crewTeam",
      displayName: "crewTeam",
      pluralDisplayName: "crewTeam",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceOrderRequiresLogistics = defineLink({
  apiName: "serviceOrderRequiresLogistics",
  one: {
    object: objServiceOrder,
    metadata: {
      apiName: "logisticsRecords",
      displayName: "logisticsRecords",
      pluralDisplayName: "logisticsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteLogistics,
    metadata: {
      apiName: "serviceOrder",
      displayName: "serviceOrder",
      pluralDisplayName: "serviceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteLogisticsAtServiceSite = defineLink({
  apiName: "siteLogisticsAtServiceSite",
  one: {
    object: objSiteLogistics,
    metadata: {
      apiName: "logisticsRecords",
      displayName: "logisticsRecords",
      pluralDisplayName: "logisticsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceOrder,
    metadata: {
      apiName: "serviceOrder",
      displayName: "serviceOrder",
      pluralDisplayName: "serviceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyIncidentAtServiceOrder = defineLink({
  apiName: "safetyIncidentAtServiceOrder",
  one: {
    object: objSafetyIncident,
    metadata: {
      apiName: "incidents",
      displayName: "incidents",
      pluralDisplayName: "incidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceOrder,
    metadata: {
      apiName: "serviceOrderRef5",
      displayName: "serviceOrderRef5",
      pluralDisplayName: "serviceOrderRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeServiceOrder = defineCreateObjectAction({
  objectType: objServiceOrder,
  apiName: "intake-service-order",
  displayName: "Intake Service Order",
  description: "Create and verify a new contractor-side service order from an operator request. Validates scope against the contractor-not-operator boundary and sets initial verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    operatorSiteId: reqStr(),
    serviceCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleCrewDispatch = defineCreateObjectAction({
  objectType: objCrewDispatch,
  apiName: "schedule-crew-dispatch",
  displayName: "Schedule Crew Dispatch",
  description: "Propose a crew dispatch for a verified service order. Assigns a crew team, sets scheduling parameters, and triggers governor gate approval before confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchCode: reqStr(),
    crewId: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "log-safety-incident",
  displayName: "Log Safety Incident",
  description: "Record a safety incident at a contractor service site. Automatically escalates to human review — no automated resolution path exists for contractor-side incidents.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentCode: reqStr(),
    incidentType: reqStr(),
    siteId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Record a governor decision on a gated action. Enforces the hard block on operator-exclusive decisions (blasting, extraction, mine safety determinations) with no override path.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateCode: reqStr(),
    gateType: reqStr(),
    decision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCrewTeam = defineCreateObjectAction({
  objectType: objCrewTeam,
  apiName: "register-crew-team",
  displayName: "Register Crew Team",
  description: "Register a new contractor crew team with certification details and availability status for dispatch scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    teamCode: reqStr(),
    teamName: reqStr(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateLogisticsStatus = defineCreateObjectAction({
  objectType: objSiteLogistics,
  apiName: "update-logistics-status",
  displayName: "Update Logistics Status",
  description: "Update the status of an active logistics movement (transport, crew movement, or supply delivery) to reflect current tracking state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logisticsCode: reqStr(),
    transportMode: reqStr(),
    originFacility: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
