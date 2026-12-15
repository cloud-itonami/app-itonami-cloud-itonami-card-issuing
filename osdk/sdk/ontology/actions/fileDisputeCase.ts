import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileDisputeCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cardId: {
      displayName: 'CardId';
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
    disputedAmount: {
      displayName: 'DisputedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    disputeId: {
      displayName: 'DisputeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disputeReasonCode: {
      displayName: 'DisputeReasonCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disputeStatus: {
      displayName: 'DisputeStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    filedAt: {
      displayName: 'FiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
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
   * Initiate an issuer-side dispute or chargeback case against a cardholder transaction with the appropriate network reason code.
   */
  export interface Params {
    readonly cardId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disputedAmount: ActionParam.PrimitiveType<'double'>;

    readonly disputeId: ActionParam.PrimitiveType<'string'>;

    readonly disputeReasonCode: ActionParam.PrimitiveType<'string'>;

    readonly disputeStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate an issuer-side dispute or chargeback case against a cardholder transaction with the appropriate network reason code.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileDisputeCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileDisputeCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate an issuer-side dispute or chargeback case against a cardholder transaction with the appropriate network reason code.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cardId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} disputedAmount
 * @param {ActionParam.PrimitiveType<"string">} disputeId
 * @param {ActionParam.PrimitiveType<"string">} disputeReasonCode
 * @param {ActionParam.PrimitiveType<"string">} disputeStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileDisputeCase extends ActionDefinition<fileDisputeCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileDisputeCase';
    description: 'Initiate an issuer-side dispute or chargeback case against a cardholder transaction with the appropriate network reason code.';
    displayName: 'File Dispute Case';
    modifiedEntities: {
      DisputeCase: {
        created: true;
        modified: false;
      };
    };
    parameters: fileDisputeCase.ParamsDefinition;
    rid: 'ri.action.file-dispute-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-dispute-case';

    signatures: fileDisputeCase.Signatures;
  };
  apiName: 'fileDisputeCase';
  type: 'action';
  unsanitizedApiName: 'file-dispute-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileDisputeCase: fileDisputeCase = {
  apiName: 'fileDisputeCase',
  type: 'action',
  unsanitizedApiName: 'file-dispute-case',
  osdkMetadata: $osdkMetadata,
};
