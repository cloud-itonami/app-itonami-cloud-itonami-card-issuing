import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CardholderAccount } from './CardholderAccount.js';
import type { AuthorizationPolicy } from './AuthorizationPolicy.js';
import type { BinSponsorship } from './BinSponsorship.js';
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

export namespace CardProgram {
  export type PropertyKeys =
    | 'cardBrand'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'issuerBinRange'
    | 'programId'
    | 'programName'
    | 'regulatoryJurisdiction'
    | 'sponsorshipId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizationPolicies: AuthorizationPolicy.ObjectSet;
    readonly cardholderAccounts: CardholderAccount.ObjectSet;
    readonly sponsoringAgreement: $SingleLinkAccessor<BinSponsorship>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CardBrand'
     */
    readonly cardBrand: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuerBinRange'
     */
    readonly issuerBinRange: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgramId'
     */
    readonly programId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProgramName'
     */
    readonly programName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulatoryJurisdiction'
     */
    readonly regulatoryJurisdiction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SponsorshipId'
     */
    readonly sponsorshipId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CardProgram, CardProgram.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CardProgram.Props = keyof CardProgram.Props,
  > = $Osdk.Instance<CardProgram, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CardProgram.Props = keyof CardProgram.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CardProgram extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CardProgram';
  primaryKeyApiName: 'programId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CardProgram.ObjectSet;
    props: CardProgram.Props;
    linksType: CardProgram.Links;
    strictProps: CardProgram.StrictProps;
    requiredProps: 'programId';
    apiName: 'CardProgram';
    description: 'A licensed card-issuing program managed by an issuer bank or EMI, encompassing BIN ranges, product rules, and regulatory obligations.';
    displayName: 'Card Issuing Program';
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
      authorizationPolicies: $ObjectMetadata.Link<AuthorizationPolicy, true>;
      cardholderAccounts: $ObjectMetadata.Link<CardholderAccount, true>;
      sponsoringAgreement: $ObjectMetadata.Link<BinSponsorship, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'programId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CardBrand'
       */
      cardBrand: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuerBinRange'
       */
      issuerBinRange: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgramId'
       */
      programId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgramName'
       */
      programName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulatoryJurisdiction'
       */
      regulatoryJurisdiction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SponsorshipId'
       */
      sponsorshipId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CardProgram';
    status: 'ACTIVE';
    titleProperty: 'programId';
    type: 'object';
    visibility: undefined;
  };
}

export const CardProgram = {
  type: 'object',
  apiName: 'CardProgram',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'programId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CardProgram',
  },
} satisfies CardProgram & { internalDoNotUseMetadata: { rid: string } } as CardProgram;
