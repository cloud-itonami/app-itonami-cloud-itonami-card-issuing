import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessBinJurisdiction {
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
  };

  /**
   * Assess a BIN jurisdiction against the G2 regulatory catalog. Unknown ISO3 codes fail closed.
   */
  export interface Params {
    readonly bin: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionIso3: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly specBasisRef: ActionParam.PrimitiveType<'string'>;

    readonly sponsorStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assess a BIN jurisdiction against the G2 regulatory catalog. Unknown ISO3 codes fail closed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessBinJurisdiction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessBinJurisdiction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assess a BIN jurisdiction against the G2 regulatory catalog. Unknown ISO3 codes fail closed.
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
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionIso3
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} specBasisRef
 * @param {ActionParam.PrimitiveType<"string">} [sponsorStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessBinJurisdiction extends ActionDefinition<assessBinJurisdiction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessBinJurisdiction';
    description: 'Assess a BIN jurisdiction against the G2 regulatory catalog. Unknown ISO3 codes fail closed.';
    displayName: 'Assess BIN Jurisdiction';
    modifiedEntities: {
      BinProgram: {
        created: true;
        modified: false;
      };
    };
    parameters: assessBinJurisdiction.ParamsDefinition;
    rid: 'ri.action.assess-bin-jurisdiction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-bin-jurisdiction';

    signatures: assessBinJurisdiction.Signatures;
  };
  apiName: 'assessBinJurisdiction';
  type: 'action';
  unsanitizedApiName: 'assess-bin-jurisdiction';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessBinJurisdiction: assessBinJurisdiction = {
  apiName: 'assessBinJurisdiction',
  type: 'action',
  unsanitizedApiName: 'assess-bin-jurisdiction',
  osdkMetadata: $osdkMetadata,
};
