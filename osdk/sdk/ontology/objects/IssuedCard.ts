import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CardholderAccount } from './CardholderAccount.js';
import type { DisputeCase } from './DisputeCase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IssuedCard {
  export type PropertyKeys =
    | 'accountId'
    | 'cardId'
    | 'cardState'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryDate'
    | 'governanceStatus'
    | 'issuanceChannel'
    | 'issuedAt'
    | 'maskedPan'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly disputeCases: DisputeCase.ObjectSet;
    readonly holderAccount: $SingleLinkAccessor<CardholderAccount>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccountId'
     */
    readonly accountId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CardId'
     */
    readonly cardId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CardState'
     */
    readonly cardState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuanceChannel'
     */
    readonly issuanceChannel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaskedPan'
     */
    readonly maskedPan: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IssuedCard, IssuedCard.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IssuedCard.Props = keyof IssuedCard.Props,
  > = $Osdk.Instance<IssuedCard, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IssuedCard.Props = keyof IssuedCard.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IssuedCard extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IssuedCard';
  primaryKeyApiName: 'cardId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IssuedCard.ObjectSet;
    props: IssuedCard.Props;
    linksType: IssuedCard.Links;
    strictProps: IssuedCard.StrictProps;
    requiredProps: 'cardId';
    apiName: 'IssuedCard';
    description: 'A physical or virtual card issued to a cardholder account, tracking its lifecycle from issuance through activation, renewal, and closure.';
    displayName: 'Issued Card';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      disputeCases: $ObjectMetadata.Link<DisputeCase, true>;
      holderAccount: $ObjectMetadata.Link<CardholderAccount, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cardId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccountId'
       */
      accountId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CardId'
       */
      cardId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CardState'
       */
      cardState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuanceChannel'
       */
      issuanceChannel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaskedPan'
       */
      maskedPan: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IssuedCard';
    status: 'ACTIVE';
    titleProperty: 'cardId';
    type: 'object';
    visibility: undefined;
  };
}

export const IssuedCard = {
  type: 'object',
  apiName: 'IssuedCard',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cardId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IssuedCard',
  },
} satisfies IssuedCard & { internalDoNotUseMetadata: { rid: string } } as IssuedCard;
