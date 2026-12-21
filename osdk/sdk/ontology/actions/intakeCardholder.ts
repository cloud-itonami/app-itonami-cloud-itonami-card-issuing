import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeCardholder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    availableBalanceMinor: {
      displayName: 'AvailableBalanceMinor';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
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
    cardholderId: {
      displayName: 'CardholderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cardIssued: {
      displayName: 'CardIssued';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    cardRef: {
      displayName: 'CardRef';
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
    creditLimitMinor: {
      displayName: 'CreditLimitMinor';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    dailyLimitMinor: {
      displayName: 'DailyLimitMinor';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    dailySpendUsedMinor: {
      displayName: 'DailySpendUsedMinor';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    fundingAccountRef: {
      displayName: 'FundingAccountRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fundingVerified: {
      displayName: 'FundingVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    status: {
      displayName: 'Status';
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
   * Intake a cardholder account for BIN sponsorship. Intake never sets a card reference or issued status.
   */
  export interface Params {
    readonly availableBalanceMinor?: ActionParam.PrimitiveType<'integer'> | null;

    readonly bin: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cardholderId: ActionParam.PrimitiveType<'string'>;

    readonly cardIssued?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly cardRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditLimitMinor?: ActionParam.PrimitiveType<'integer'> | null;

    readonly dailyLimitMinor?: ActionParam.PrimitiveType<'integer'> | null;

    readonly dailySpendUsedMinor?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fundingAccountRef: ActionParam.PrimitiveType<'string'>;

    readonly fundingVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionIso3: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Intake a cardholder account for BIN sponsorship. Intake never sets a card reference or issued status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeCardholder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeCardholder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Intake a cardholder account for BIN sponsorship. Intake never sets a card reference or issued status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [availableBalanceMinor]
 * @param {ActionParam.PrimitiveType<"string">} bin
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} cardholderId
 * @param {ActionParam.PrimitiveType<"boolean">} [cardIssued]
 * @param {ActionParam.PrimitiveType<"string">} [cardRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [creditLimitMinor]
 * @param {ActionParam.PrimitiveType<"integer">} [dailyLimitMinor]
 * @param {ActionParam.PrimitiveType<"integer">} [dailySpendUsedMinor]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fundingAccountRef
 * @param {ActionParam.PrimitiveType<"boolean">} fundingVerified
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionIso3
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeCardholder extends ActionDefinition<intakeCardholder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeCardholder';
    description: 'Intake a cardholder account for BIN sponsorship. Intake never sets a card reference or issued status.';
    displayName: 'Intake Cardholder';
    modifiedEntities: {
      CardholderAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeCardholder.ParamsDefinition;
    rid: 'ri.action.intake-cardholder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-cardholder';

    signatures: intakeCardholder.Signatures;
  };
  apiName: 'intakeCardholder';
  type: 'action';
  unsanitizedApiName: 'intake-cardholder';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeCardholder: intakeCardholder = {
  apiName: 'intakeCardholder',
  type: 'action',
  unsanitizedApiName: 'intake-cardholder',
  osdkMetadata: $osdkMetadata,
};
