import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sponsorBinProgram {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bin: {
      displayName: 'Bin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    humanApprovalRef: {
      displayName: 'HumanApprovalRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionIso3: {
      displayName: 'JurisdictionIso3';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    specBasisRef: {
      displayName: 'SpecBasisRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sponsorStatus: {
      displayName: 'SponsorStatus';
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
   * ACTUATION: sponsor a BIN program. Requires a human approval receipt bound to the validationDigest; never auto-commits.
   */
  export interface Params {
    readonly bin: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanApprovalRef: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionIso3: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly specBasisRef: ActionParam.PrimitiveType<'string'>;

    readonly sponsorStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ACTUATION: sponsor a BIN program. Requires a human approval receipt bound to the validationDigest; never auto-commits.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sponsorBinProgram.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sponsorBinProgram.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ACTUATION: sponsor a BIN program. Requires a human approval receipt bound to the validationDigest; never auto-commits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bin
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} humanApprovalRef
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionIso3
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} specBasisRef
 * @param {ActionParam.PrimitiveType<"string">} sponsorStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sponsorBinProgram extends ActionDefinition<sponsorBinProgram.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sponsorBinProgram';
    description: 'ACTUATION: sponsor a BIN program. Requires a human approval receipt bound to the validationDigest; never auto-commits.';
    displayName: 'Sponsor BIN Program';
    modifiedEntities: {
      BinProgram: {
        created: true;
        modified: false;
      };
    };
    parameters: sponsorBinProgram.ParamsDefinition;
    rid: 'ri.action.sponsor-bin-program';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sponsor-bin-program';

    signatures: sponsorBinProgram.Signatures;
  };
  apiName: 'sponsorBinProgram';
  type: 'action';
  unsanitizedApiName: 'sponsor-bin-program';
  osdkMetadata: typeof $osdkMetadata;
}

export const sponsorBinProgram: sponsorBinProgram = {
  apiName: 'sponsorBinProgram',
  type: 'action',
  unsanitizedApiName: 'sponsor-bin-program',
  osdkMetadata: $osdkMetadata,
};
