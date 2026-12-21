import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CardholderAccount } from './CardholderAccount.js';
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

export namespace CardLifecycleEvent {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'cardholderId'
    | 'createdAt'
    | 'egressPermitted'
    | 'event'
    | 'executionMode'
    | 'fromStatus'
    | 'governanceStatus'
    | 'lifecycleEventId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'toStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cardholder: $SingleLinkAccessor<CardholderAccount>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CardholderId'
     */
    readonly cardholderId: $PropType['string'] | undefined;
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
     *   display name: 'Event'
     */
    readonly event: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FromStatus'
     */
    readonly fromStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LifecycleEventId'
     */
    readonly lifecycleEventId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToStatus'
     */
    readonly toStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CardLifecycleEvent, CardLifecycleEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CardLifecycleEvent.Props = keyof CardLifecycleEvent.Props,
  > = $Osdk.Instance<CardLifecycleEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CardLifecycleEvent.Props = keyof CardLifecycleEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CardLifecycleEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CardLifecycleEvent';
  primaryKeyApiName: 'lifecycleEventId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CardLifecycleEvent.ObjectSet;
    props: CardLifecycleEvent.Props;
    linksType: CardLifecycleEvent.Links;
    strictProps: CardLifecycleEvent.StrictProps;
    requiredProps: 'lifecycleEventId';
    apiName: 'CardLifecycleEvent';
    description: 'Lifecycle transition history (activate/block/reissue/close) for an issued tokenized card.';
    displayName: 'Card Lifecycle Event';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      cardholder: $ObjectMetadata.Link<CardholderAccount, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lifecycleEventId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CardholderId'
       */
      cardholderId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Event'
       */
      event: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FromStatus'
       */
      fromStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleEventId'
       */
      lifecycleEventId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToStatus'
       */
      toStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CardLifecycleEvent';
    status: 'ACTIVE';
    titleProperty: 'lifecycleEventId';
    type: 'object';
    visibility: undefined;
  };
}

export const CardLifecycleEvent = {
  type: 'object',
  apiName: 'CardLifecycleEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lifecycleEventId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CardLifecycleEvent',
  },
} satisfies CardLifecycleEvent & { internalDoNotUseMetadata: { rid: string } } as CardLifecycleEvent;
