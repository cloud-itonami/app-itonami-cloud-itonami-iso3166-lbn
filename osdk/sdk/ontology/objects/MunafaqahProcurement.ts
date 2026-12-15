import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MudakhilEntity } from './MudakhilEntity.js';
import type { QanunStatute } from './QanunStatute.js';
import type { IdaraAuthority } from './IdaraAuthority.js';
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

export namespace MunafaqahProcurement {
  export type PropertyKeys =
    | 'authorityId'
    | 'createdAt'
    | 'currentPhase'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedValueLbp'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublicProcurement'
    | 'procurementId'
    | 'publicationDate'
    | 'tenderTitleArabic'
    | 'tenderTitleLatin'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly administeringAuthority: $SingleLinkAccessor<IdaraAuthority>;
    readonly governingStatutes: QanunStatute.ObjectSet;
    readonly participantEntity: $SingleLinkAccessor<MudakhilEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorityId'
     */
    readonly authorityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPhase'
     */
    readonly currentPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedValueLbp'
     */
    readonly estimatedValueLbp: $PropType['double'] | undefined;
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
     *   display name: 'IsPublicProcurement'
     */
    readonly isPublicProcurement: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcurementId'
     */
    readonly procurementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PublicationDate'
     */
    readonly publicationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderTitleArabic'
     */
    readonly tenderTitleArabic: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderTitleLatin'
     */
    readonly tenderTitleLatin: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MunafaqahProcurement, MunafaqahProcurement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MunafaqahProcurement.Props = keyof MunafaqahProcurement.Props,
  > = $Osdk.Instance<MunafaqahProcurement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MunafaqahProcurement.Props = keyof MunafaqahProcurement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MunafaqahProcurement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MunafaqahProcurement';
  primaryKeyApiName: 'procurementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MunafaqahProcurement.ObjectSet;
    props: MunafaqahProcurement.Props;
    linksType: MunafaqahProcurement.Links;
    strictProps: MunafaqahProcurement.StrictProps;
    requiredProps: 'procurementId';
    apiName: 'MunafaqahProcurement';
    description: 'A public procurement process governed by PPA Law No. 244 of 2021 (as amended by Law No. 309 of 2023), tracked through its lifecycle phases.';
    displayName: 'Procurement Procedure';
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
      administeringAuthority: $ObjectMetadata.Link<IdaraAuthority, false>;
      governingStatutes: $ObjectMetadata.Link<QanunStatute, true>;
      participantEntity: $ObjectMetadata.Link<MudakhilEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'procurementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorityId'
       */
      authorityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPhase'
       */
      currentPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedValueLbp'
       */
      estimatedValueLbp: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsPublicProcurement'
       */
      isPublicProcurement: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcurementId'
       */
      procurementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationDate'
       */
      publicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderTitleArabic'
       */
      tenderTitleArabic: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderTitleLatin'
       */
      tenderTitleLatin: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MunafaqahProcurement';
    status: 'ACTIVE';
    titleProperty: 'procurementId';
    type: 'object';
    visibility: undefined;
  };
}

export const MunafaqahProcurement = {
  type: 'object',
  apiName: 'MunafaqahProcurement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'procurementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MunafaqahProcurement',
  },
} satisfies MunafaqahProcurement & { internalDoNotUseMetadata: { rid: string } } as MunafaqahProcurement;
