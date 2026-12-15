import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueCardToHolder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cardId: {
      displayName: 'CardId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cardState: {
      displayName: 'CardState';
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuanceChannel: {
      displayName: 'IssuanceChannel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maskedPan: {
      displayName: 'MaskedPan';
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
   * Issue a new physical or virtual card to an existing cardholder account, assigning a PAN from the program's BIN range.
   */
  export interface Params {
    readonly accountId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cardId: ActionParam.PrimitiveType<'string'>;

    readonly cardState: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuanceChannel?: ActionParam.PrimitiveType<'string'> | null;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maskedPan: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a new physical or virtual card to an existing cardholder account, assigning a PAN from the program's BIN range.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueCardToHolder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueCardToHolder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a new physical or virtual card to an existing cardholder account, assigning a PAN from the program's BIN range.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accountId]
 * @param {ActionParam.PrimitiveType<"string">} cardId
 * @param {ActionParam.PrimitiveType<"string">} cardState
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [issuanceChannel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} maskedPan
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueCardToHolder extends ActionDefinition<issueCardToHolder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueCardToHolder';
    description: "Issue a new physical or virtual card to an existing cardholder account, assigning a PAN from the program's BIN range.";
    displayName: 'Issue Card to Holder';
    modifiedEntities: {
      IssuedCard: {
        created: true;
        modified: false;
      };
    };
    parameters: issueCardToHolder.ParamsDefinition;
    rid: 'ri.action.issue-card-to-holder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-card-to-holder';

    signatures: issueCardToHolder.Signatures;
  };
  apiName: 'issueCardToHolder';
  type: 'action';
  unsanitizedApiName: 'issue-card-to-holder';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueCardToHolder: issueCardToHolder = {
  apiName: 'issueCardToHolder',
  type: 'action',
  unsanitizedApiName: 'issue-card-to-holder',
  osdkMetadata: $osdkMetadata,
};
