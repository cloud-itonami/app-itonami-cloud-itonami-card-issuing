import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateAuthorizationPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    geoRestrictionEnabled: {
      displayName: 'GeoRestrictionEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxTransactionAmount: {
      displayName: 'MaxTransactionAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyVersion: {
      displayName: 'PolicyVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    programId: {
      displayName: 'ProgramId';
      multiplicity: false;
      nullable: true;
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
    velocityThreshold: {
      displayName: 'VelocityThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Modify issuer-side real-time authorization decision rules including transaction limits, velocity thresholds, and geographic restrictions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geoRestrictionEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxTransactionAmount: ActionParam.PrimitiveType<'double'>;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyVersion: ActionParam.PrimitiveType<'integer'>;

    readonly programId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly velocityThreshold: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modify issuer-side real-time authorization decision rules including transaction limits, velocity thresholds, and geographic restrictions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateAuthorizationPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateAuthorizationPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modify issuer-side real-time authorization decision rules including transaction limits, velocity thresholds, and geographic restrictions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [geoRestrictionEnabled]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"double">} maxTransactionAmount
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"integer">} policyVersion
 * @param {ActionParam.PrimitiveType<"string">} [programId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} velocityThreshold
 */
export interface updateAuthorizationPolicy extends ActionDefinition<updateAuthorizationPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateAuthorizationPolicy';
    description: 'Modify issuer-side real-time authorization decision rules including transaction limits, velocity thresholds, and geographic restrictions.';
    displayName: 'Update Authorization Policy';
    modifiedEntities: {
      AuthorizationPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: updateAuthorizationPolicy.ParamsDefinition;
    rid: 'ri.action.update-authorization-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-authorization-policy';

    signatures: updateAuthorizationPolicy.Signatures;
  };
  apiName: 'updateAuthorizationPolicy';
  type: 'action';
  unsanitizedApiName: 'update-authorization-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateAuthorizationPolicy: updateAuthorizationPolicy = {
  apiName: 'updateAuthorizationPolicy',
  type: 'action',
  unsanitizedApiName: 'update-authorization-policy',
  osdkMetadata: $osdkMetadata,
};
