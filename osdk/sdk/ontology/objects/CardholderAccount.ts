import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IssuedCard } from './IssuedCard.js';
import type { IssuerAuthorization } from './IssuerAuthorization.js';
import type { CardLifecycleEvent } from './CardLifecycleEvent.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace CardholderAccount {
  export type PropertyKeys =
    | 'availableBalanceMinor'
    | 'bin'
    | 'canonicalTargetId'
    | 'cardholderId'
    | 'cardIssued'
    | 'cardRef'
    | 'createdAt'
    | 'creditLimitMinor'
    | 'dailyLimitMinor'
    | 'dailySpendUsedMinor'
    | 'egressPermitted'
    | 'executionMode'
    | 'fundingAccountRef'
    | 'fundingVerified'
    | 'governanceStatus'
    | 'jurisdictionIso3'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizations: IssuerAuthorization.ObjectSet;
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly issuedCards: IssuedCard.ObjectSet;
    readonly lifecycleEvents: CardLifecycleEvent.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AvailableBalanceMinor'
     */
    readonly availableBalanceMinor: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Bin'
     */
    readonly bin: $PropType['string'] | undefined;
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
    readonly cardholderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CardIssued'
     */
    readonly cardIssued: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CardRef'
     */
    readonly cardRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreditLimitMinor'
     */
    readonly creditLimitMinor: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DailyLimitMinor'
     */
    readonly dailyLimitMinor: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DailySpendUsedMinor'
     */
    readonly dailySpendUsedMinor: $PropType['integer'] | undefined;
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
     *   display name: 'FundingAccountRef'
     */
    readonly fundingAccountRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FundingVerified'
     */
    readonly fundingVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionIso3'
     */
    readonly jurisdictionIso3: $PropType['string'] | undefined;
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
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CardholderAccount, CardholderAccount.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CardholderAccount.Props = keyof CardholderAccount.Props,
  > = $Osdk.Instance<CardholderAccount, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CardholderAccount.Props = keyof CardholderAccount.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CardholderAccount extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CardholderAccount';
  primaryKeyApiName: 'cardholderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CardholderAccount.ObjectSet;
    props: CardholderAccount.Props;
    linksType: CardholderAccount.Links;
    strictProps: CardholderAccount.StrictProps;
    requiredProps: 'cardholderId';
    apiName: 'CardholderAccount';
    description: 'Cardholder intake record for BIN sponsorship and tokenized card issuance. Stores a tokenized cardRef only; a raw PAN is never persisted (ADR-0093).';
    displayName: 'Cardholder Account';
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
      authorizations: $ObjectMetadata.Link<IssuerAuthorization, true>;
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      issuedCards: $ObjectMetadata.Link<IssuedCard, true>;
      lifecycleEvents: $ObjectMetadata.Link<CardLifecycleEvent, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cardholderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AvailableBalanceMinor'
       */
      availableBalanceMinor: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Bin'
       */
      bin: $PropertyDef<'string', 'nullable', 'single'>;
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
      cardholderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CardIssued'
       */
      cardIssued: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CardRef'
       */
      cardRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreditLimitMinor'
       */
      creditLimitMinor: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DailyLimitMinor'
       */
      dailyLimitMinor: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DailySpendUsedMinor'
       */
      dailySpendUsedMinor: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'FundingAccountRef'
       */
      fundingAccountRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FundingVerified'
       */
      fundingVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionIso3'
       */
      jurisdictionIso3: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CardholderAccount';
    status: 'ACTIVE';
    titleProperty: 'cardholderId';
    type: 'object';
    visibility: undefined;
  };
}

export const CardholderAccount = {
  type: 'object',
  apiName: 'CardholderAccount',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cardholderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CardholderAccount',
  },
} satisfies CardholderAccount & { internalDoNotUseMetadata: { rid: string } } as CardholderAccount;
