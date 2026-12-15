import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IssuedCard } from './IssuedCard.js';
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

export namespace DisputeCase {
  export type PropertyKeys =
    | 'cardId'
    | 'createdAt'
    | 'disputedAmount'
    | 'disputeId'
    | 'disputeReasonCode'
    | 'disputeStatus'
    | 'egressPermitted'
    | 'executionMode'
    | 'filedAt'
    | 'governanceStatus'
    | 'resolvedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly relatedCard: $SingleLinkAccessor<IssuedCard>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CardId'
     */
    readonly cardId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisputedAmount'
     */
    readonly disputedAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisputeId'
     */
    readonly disputeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DisputeReasonCode'
     */
    readonly disputeReasonCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisputeStatus'
     */
    readonly disputeStatus: $PropType['string'] | undefined;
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
     *   display name: 'FiledAt'
     */
    readonly filedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolvedAt'
     */
    readonly resolvedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DisputeCase, DisputeCase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisputeCase.Props = keyof DisputeCase.Props,
  > = $Osdk.Instance<DisputeCase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisputeCase.Props = keyof DisputeCase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DisputeCase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DisputeCase';
  primaryKeyApiName: 'disputeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DisputeCase.ObjectSet;
    props: DisputeCase.Props;
    linksType: DisputeCase.Links;
    strictProps: DisputeCase.StrictProps;
    requiredProps: 'disputeId';
    apiName: 'DisputeCase';
    description: 'An issuer-initiated dispute or chargeback case filed against a cardholder transaction, tracking resolution through the card network.';
    displayName: 'Dispute / Chargeback Case';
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
      relatedCard: $ObjectMetadata.Link<IssuedCard, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'disputeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CardId'
       */
      cardId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisputedAmount'
       */
      disputedAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisputeId'
       */
      disputeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisputeReasonCode'
       */
      disputeReasonCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisputeStatus'
       */
      disputeStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FiledAt'
       */
      filedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolvedAt'
       */
      resolvedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.DisputeCase';
    status: 'ACTIVE';
    titleProperty: 'disputeId';
    type: 'object';
    visibility: undefined;
  };
}

export const DisputeCase = {
  type: 'object',
  apiName: 'DisputeCase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'disputeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DisputeCase',
  },
} satisfies DisputeCase & { internalDoNotUseMetadata: { rid: string } } as DisputeCase;
