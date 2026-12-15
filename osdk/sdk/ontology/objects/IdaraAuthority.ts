import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MunafaqahProcurement } from './MunafaqahProcurement.js';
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

export namespace IdaraAuthority {
  export type PropertyKeys =
    | 'authorityId'
    | 'authorityNameArabic'
    | 'authorityNameLatin'
    | 'authorityUrl'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOperational'
    | 'parentMinistry'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly administeredProcurements: MunafaqahProcurement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorityId'
     */
    readonly authorityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AuthorityNameArabic'
     */
    readonly authorityNameArabic: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthorityNameLatin'
     */
    readonly authorityNameLatin: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthorityUrl'
     */
    readonly authorityUrl: $PropType['string'] | undefined;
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
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentMinistry'
     */
    readonly parentMinistry: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<IdaraAuthority, IdaraAuthority.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IdaraAuthority.Props = keyof IdaraAuthority.Props,
  > = $Osdk.Instance<IdaraAuthority, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IdaraAuthority.Props = keyof IdaraAuthority.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IdaraAuthority extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IdaraAuthority';
  primaryKeyApiName: 'authorityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IdaraAuthority.ObjectSet;
    props: IdaraAuthority.Props;
    linksType: IdaraAuthority.Links;
    strictProps: IdaraAuthority.StrictProps;
    requiredProps: 'authorityId';
    apiName: 'IdaraAuthority';
    description: 'A Lebanese government authority responsible for administering market-entry, procurement, or investment regulation (e.g., PPA, Commercial Registry, IDAL).';
    displayName: 'Regulatory Authority';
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
      administeredProcurements: $ObjectMetadata.Link<MunafaqahProcurement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'authorityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorityId'
       */
      authorityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorityNameArabic'
       */
      authorityNameArabic: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorityNameLatin'
       */
      authorityNameLatin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorityUrl'
       */
      authorityUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentMinistry'
       */
      parentMinistry: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.IdaraAuthority';
    status: 'ACTIVE';
    titleProperty: 'authorityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IdaraAuthority = {
  type: 'object',
  apiName: 'IdaraAuthority',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'authorityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IdaraAuthority',
  },
} satisfies IdaraAuthority & { internalDoNotUseMetadata: { rid: string } } as IdaraAuthority;
