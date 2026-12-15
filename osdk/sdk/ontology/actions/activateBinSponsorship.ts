import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateBinSponsorship {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    binRange: {
      displayName: 'BinRange';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    networkName: {
      displayName: 'NetworkName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sponsorshipExpiry: {
      displayName: 'SponsorshipExpiry';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sponsorshipId: {
      displayName: 'SponsorshipId';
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
   * Activate or renew a BIN range sponsorship agreement with a card network for a specific issuing program.
   */
  export interface Params {
    readonly binRange: ActionParam.PrimitiveType<'string'>;

    readonly complianceScore?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly networkName: ActionParam.PrimitiveType<'string'>;

    readonly sponsorshipExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly sponsorshipId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate or renew a BIN range sponsorship agreement with a card network for a specific issuing program.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateBinSponsorship.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateBinSponsorship.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate or renew a BIN range sponsorship agreement with a card network for a specific issuing program.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} binRange
 * @param {ActionParam.PrimitiveType<"integer">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} networkName
 * @param {ActionParam.PrimitiveType<"timestamp">} sponsorshipExpiry
 * @param {ActionParam.PrimitiveType<"string">} sponsorshipId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateBinSponsorship extends ActionDefinition<activateBinSponsorship.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateBinSponsorship';
    description: 'Activate or renew a BIN range sponsorship agreement with a card network for a specific issuing program.';
    displayName: 'Activate BIN Sponsorship';
    modifiedEntities: {
      BinSponsorship: {
        created: true;
        modified: false;
      };
    };
    parameters: activateBinSponsorship.ParamsDefinition;
    rid: 'ri.action.activate-bin-sponsorship';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-bin-sponsorship';

    signatures: activateBinSponsorship.Signatures;
  };
  apiName: 'activateBinSponsorship';
  type: 'action';
  unsanitizedApiName: 'activate-bin-sponsorship';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateBinSponsorship: activateBinSponsorship = {
  apiName: 'activateBinSponsorship',
  type: 'action',
  unsanitizedApiName: 'activate-bin-sponsorship',
  osdkMetadata: $osdkMetadata,
};
