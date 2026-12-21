import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueTokenizedCard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    cardRef: {
      displayName: 'CardRef';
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
    maskedReference: {
      displayName: 'MaskedReference';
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
   * ACTUATION: issue a tokenized card. Only the tokenized cardRef is stored; the synthetic PAN is Luhn-checked and discarded. Requires human approval.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cardholderId: ActionParam.PrimitiveType<'string'>;

    readonly cardRef: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanApprovalRef: ActionParam.PrimitiveType<'string'>;

    readonly maskedReference: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * ACTUATION: issue a tokenized card. Only the tokenized cardRef is stored; the synthetic PAN is Luhn-checked and discarded. Requires human approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueTokenizedCard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueTokenizedCard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * ACTUATION: issue a tokenized card. Only the tokenized cardRef is stored; the synthetic PAN is Luhn-checked and discarded. Requires human approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} cardholderId
 * @param {ActionParam.PrimitiveType<"string">} cardRef
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} humanApprovalRef
 * @param {ActionParam.PrimitiveType<"string">} maskedReference
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueTokenizedCard extends ActionDefinition<issueTokenizedCard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueTokenizedCard';
    description: 'ACTUATION: issue a tokenized card. Only the tokenized cardRef is stored; the synthetic PAN is Luhn-checked and discarded. Requires human approval.';
    displayName: 'Issue Tokenized Card';
    modifiedEntities: {
      IssuedCard: {
        created: true;
        modified: false;
      };
    };
    parameters: issueTokenizedCard.ParamsDefinition;
    rid: 'ri.action.issue-tokenized-card';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-tokenized-card';

    signatures: issueTokenizedCard.Signatures;
  };
  apiName: 'issueTokenizedCard';
  type: 'action';
  unsanitizedApiName: 'issue-tokenized-card';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueTokenizedCard: issueTokenizedCard = {
  apiName: 'issueTokenizedCard',
  type: 'action',
  unsanitizedApiName: 'issue-tokenized-card',
  osdkMetadata: $osdkMetadata,
};
