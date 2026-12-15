import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateLogisticsStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cargoWeightKg: {
      displayName: 'CargoWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationSite: {
      displayName: 'DestinationSite';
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
    logisticsCode: {
      displayName: 'LogisticsCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logisticsStatus: {
      displayName: 'LogisticsStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    originFacility: {
      displayName: 'OriginFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transportMode: {
      displayName: 'TransportMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Update the status of an active logistics movement (transport, crew movement, or supply delivery) to reflect current tracking state.
   */
  export interface Params {
    readonly cargoWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationSite?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logisticsCode: ActionParam.PrimitiveType<'string'>;

    readonly logisticsStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly originFacility: ActionParam.PrimitiveType<'string'>;

    readonly transportMode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the status of an active logistics movement (transport, crew movement, or supply delivery) to reflect current tracking state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateLogisticsStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateLogisticsStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the status of an active logistics movement (transport, crew movement, or supply delivery) to reflect current tracking state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [cargoWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [destinationSite]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} logisticsCode
 * @param {ActionParam.PrimitiveType<"string">} [logisticsStatus]
 * @param {ActionParam.PrimitiveType<"string">} originFacility
 * @param {ActionParam.PrimitiveType<"string">} transportMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateLogisticsStatus extends ActionDefinition<updateLogisticsStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateLogisticsStatus';
    description: 'Update the status of an active logistics movement (transport, crew movement, or supply delivery) to reflect current tracking state.';
    displayName: 'Update Logistics Status';
    modifiedEntities: {
      SiteLogistics: {
        created: true;
        modified: false;
      };
    };
    parameters: updateLogisticsStatus.ParamsDefinition;
    rid: 'ri.action.update-logistics-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-logistics-status';

    signatures: updateLogisticsStatus.Signatures;
  };
  apiName: 'updateLogisticsStatus';
  type: 'action';
  unsanitizedApiName: 'update-logistics-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateLogisticsStatus: updateLogisticsStatus = {
  apiName: 'updateLogisticsStatus',
  type: 'action',
  unsanitizedApiName: 'update-logistics-status',
  osdkMetadata: $osdkMetadata,
};
