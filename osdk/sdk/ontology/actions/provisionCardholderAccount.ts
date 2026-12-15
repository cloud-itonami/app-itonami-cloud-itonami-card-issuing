import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionCardholderAccount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accountOpenedAt: {
      displayName: 'AccountOpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creditLimitAmount: {
      displayName: 'CreditLimitAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    holderName: {
      displayName: 'HolderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDormant: {
      displayName: 'IsDormant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kycStatus: {
      displayName: 'KycStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Create and provision a new cardholder account under a card program, including KYC verification and credit limit assignment.
   */
  export interface Params {
    readonly accountId: ActionParam.PrimitiveType<'string'>;

    readonly accountOpenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditLimitAmount: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holderName: ActionParam.PrimitiveType<'string'>;

    readonly isDormant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kycStatus: ActionParam.PrimitiveType<'string'>;

    readonly programId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and provision a new cardholder account under a card program, including KYC verification and credit limit assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionCardholderAccount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionCardholderAccount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and provision a new cardholder account under a card program, including KYC verification and credit limit assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountId
 * @param {ActionParam.PrimitiveType<"timestamp">} [accountOpenedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} creditLimitAmount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} holderName
 * @param {ActionParam.PrimitiveType<"boolean">} [isDormant]
 * @param {ActionParam.PrimitiveType<"string">} kycStatus
 * @param {ActionParam.PrimitiveType<"string">} [programId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionCardholderAccount extends ActionDefinition<provisionCardholderAccount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionCardholderAccount';
    description: 'Create and provision a new cardholder account under a card program, including KYC verification and credit limit assignment.';
    displayName: 'Provision Cardholder Account';
    modifiedEntities: {
      CardholderAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionCardholderAccount.ParamsDefinition;
    rid: 'ri.action.provision-cardholder-account';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-cardholder-account';

    signatures: provisionCardholderAccount.Signatures;
  };
  apiName: 'provisionCardholderAccount';
  type: 'action';
  unsanitizedApiName: 'provision-cardholder-account';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionCardholderAccount: provisionCardholderAccount = {
  apiName: 'provisionCardholderAccount',
  type: 'action',
  unsanitizedApiName: 'provision-cardholder-account',
  osdkMetadata: $osdkMetadata,
};
