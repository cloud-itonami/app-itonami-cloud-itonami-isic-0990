import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCrewTeam {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentAvailability: {
      displayName: 'CurrentAvailability';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    lastSafetyAudit: {
      displayName: 'LastSafetyAudit';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxPersonnel: {
      displayName: 'MaxPersonnel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    teamCode: {
      displayName: 'TeamCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    teamName: {
      displayName: 'TeamName';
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
   * Register a new contractor crew team with certification details and availability status for dispatch scheduling.
   */
  export interface Params {
    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentAvailability?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSafetyAudit?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxPersonnel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly teamCode: ActionParam.PrimitiveType<'string'>;

    readonly teamName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new contractor crew team with certification details and availability status for dispatch scheduling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCrewTeam.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCrewTeam.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new contractor crew team with certification details and availability status for dispatch scheduling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [currentAvailability]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSafetyAudit]
 * @param {ActionParam.PrimitiveType<"integer">} [maxPersonnel]
 * @param {ActionParam.PrimitiveType<"string">} teamCode
 * @param {ActionParam.PrimitiveType<"string">} teamName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCrewTeam extends ActionDefinition<registerCrewTeam.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCrewTeam';
    description: 'Register a new contractor crew team with certification details and availability status for dispatch scheduling.';
    displayName: 'Register Crew Team';
    modifiedEntities: {
      CrewTeam: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCrewTeam.ParamsDefinition;
    rid: 'ri.action.register-crew-team';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-crew-team';

    signatures: registerCrewTeam.Signatures;
  };
  apiName: 'registerCrewTeam';
  type: 'action';
  unsanitizedApiName: 'register-crew-team';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCrewTeam: registerCrewTeam = {
  apiName: 'registerCrewTeam',
  type: 'action',
  unsanitizedApiName: 'register-crew-team',
  osdkMetadata: $osdkMetadata,
};
