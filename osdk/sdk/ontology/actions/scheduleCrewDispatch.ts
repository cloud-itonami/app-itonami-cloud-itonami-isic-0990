import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleCrewDispatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewCount: {
      displayName: 'CrewCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    crewId: {
      displayName: 'CrewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchCode: {
      displayName: 'DispatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchStatus: {
      displayName: 'DispatchStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Propose a crew dispatch for a verified service order. Assigns a crew team, sets scheduling parameters, and triggers governor gate approval before confirmation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly crewId: ActionParam.PrimitiveType<'string'>;

    readonly dispatchCode: ActionParam.PrimitiveType<'string'>;

    readonly dispatchStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly scheduledEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a crew dispatch for a verified service order. Assigns a crew team, sets scheduling parameters, and triggers governor gate approval before confirmation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleCrewDispatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleCrewDispatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a crew dispatch for a verified service order. Assigns a crew team, sets scheduling parameters, and triggers governor gate approval before confirmation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [crewCount]
 * @param {ActionParam.PrimitiveType<"string">} crewId
 * @param {ActionParam.PrimitiveType<"string">} dispatchCode
 * @param {ActionParam.PrimitiveType<"string">} [dispatchStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleCrewDispatch extends ActionDefinition<scheduleCrewDispatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleCrewDispatch';
    description: 'Propose a crew dispatch for a verified service order. Assigns a crew team, sets scheduling parameters, and triggers governor gate approval before confirmation.';
    displayName: 'Schedule Crew Dispatch';
    modifiedEntities: {
      CrewDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleCrewDispatch.ParamsDefinition;
    rid: 'ri.action.schedule-crew-dispatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-crew-dispatch';

    signatures: scheduleCrewDispatch.Signatures;
  };
  apiName: 'scheduleCrewDispatch';
  type: 'action';
  unsanitizedApiName: 'schedule-crew-dispatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleCrewDispatch: scheduleCrewDispatch = {
  apiName: 'scheduleCrewDispatch',
  type: 'action',
  unsanitizedApiName: 'schedule-crew-dispatch',
  osdkMetadata: $osdkMetadata,
};
