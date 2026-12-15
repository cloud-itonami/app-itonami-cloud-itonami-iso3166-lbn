import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MudakhilEntity } from './MudakhilEntity.js';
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

export namespace MushtriBeneficiary {
  export type PropertyKeys =
    | 'beneficiaryId'
    | 'createdAt'
    | 'disclosureDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fullName'
    | 'governanceStatus'
    | 'isUndisclosed'
    | 'nationalityCode'
    | 'ownershipPercentage'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ownedEntity: $SingleLinkAccessor<MudakhilEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BeneficiaryId'
     */
    readonly beneficiaryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosureDate'
     */
    readonly disclosureDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FullName'
     */
    readonly fullName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsUndisclosed'
     */
    readonly isUndisclosed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NationalityCode'
     */
    readonly nationalityCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnershipPercentage'
     */
    readonly ownershipPercentage: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MushtriBeneficiary, MushtriBeneficiary.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MushtriBeneficiary.Props = keyof MushtriBeneficiary.Props,
  > = $Osdk.Instance<MushtriBeneficiary, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MushtriBeneficiary.Props = keyof MushtriBeneficiary.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MushtriBeneficiary extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MushtriBeneficiary';
  primaryKeyApiName: 'beneficiaryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MushtriBeneficiary.ObjectSet;
    props: MushtriBeneficiary.Props;
    linksType: MushtriBeneficiary.Links;
    strictProps: MushtriBeneficiary.StrictProps;
    requiredProps: 'beneficiaryId';
    apiName: 'MushtriBeneficiary';
    description: 'A natural or legal person with ultimate beneficial ownership or control over a MudakhilEntity, tracked for anti-corruption and beneficial-ownership-disclosure compliance.';
    displayName: 'Beneficial Owner';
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
      ownedEntity: $ObjectMetadata.Link<MudakhilEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'beneficiaryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BeneficiaryId'
       */
      beneficiaryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureDate'
       */
      disclosureDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FullName'
       */
      fullName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsUndisclosed'
       */
      isUndisclosed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NationalityCode'
       */
      nationalityCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnershipPercentage'
       */
      ownershipPercentage: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.MushtriBeneficiary';
    status: 'ACTIVE';
    titleProperty: 'beneficiaryId';
    type: 'object';
    visibility: undefined;
  };
}

export const MushtriBeneficiary = {
  type: 'object',
  apiName: 'MushtriBeneficiary',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'beneficiaryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MushtriBeneficiary',
  },
} satisfies MushtriBeneficiary & { internalDoNotUseMetadata: { rid: string } } as MushtriBeneficiary;
