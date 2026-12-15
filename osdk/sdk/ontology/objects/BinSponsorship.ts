import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CardProgram } from './CardProgram.js';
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

export namespace BinSponsorship {
  export type PropertyKeys =
    | 'binRange'
    | 'complianceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'networkName'
    | 'sponsorshipExpiry'
    | 'sponsorshipId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredPrograms: CardProgram.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BinRange'
     */
    readonly binRange: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceScore'
     */
    readonly complianceScore: $PropType['integer'] | undefined;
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
     *   display name: 'NetworkName'
     */
    readonly networkName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SponsorshipExpiry'
     */
    readonly sponsorshipExpiry: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SponsorshipId'
     */
    readonly sponsorshipId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<BinSponsorship, BinSponsorship.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BinSponsorship.Props = keyof BinSponsorship.Props,
  > = $Osdk.Instance<BinSponsorship, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BinSponsorship.Props = keyof BinSponsorship.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BinSponsorship extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BinSponsorship';
  primaryKeyApiName: 'sponsorshipId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BinSponsorship.ObjectSet;
    props: BinSponsorship.Props;
    linksType: BinSponsorship.Links;
    strictProps: BinSponsorship.StrictProps;
    requiredProps: 'sponsorshipId';
    apiName: 'BinSponsorship';
    description: 'A sponsorship agreement between a card network and an issuer for a specific BIN range, governing program authorization and compliance.';
    displayName: 'BIN Range Sponsorship';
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
      coveredPrograms: $ObjectMetadata.Link<CardProgram, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sponsorshipId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BinRange'
       */
      binRange: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceScore'
       */
      complianceScore: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'NetworkName'
       */
      networkName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SponsorshipExpiry'
       */
      sponsorshipExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SponsorshipId'
       */
      sponsorshipId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.BinSponsorship';
    status: 'ACTIVE';
    titleProperty: 'sponsorshipId';
    type: 'object';
    visibility: undefined;
  };
}

export const BinSponsorship = {
  type: 'object',
  apiName: 'BinSponsorship',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sponsorshipId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BinSponsorship',
  },
} satisfies BinSponsorship & { internalDoNotUseMetadata: { rid: string } } as BinSponsorship;
