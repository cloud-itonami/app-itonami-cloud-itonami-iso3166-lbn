import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace discloseBeneficialOwner {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    beneficiaryId: {
      displayName: 'BeneficiaryId';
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
    disclosureDate: {
      displayName: 'DisclosureDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fullName: {
      displayName: 'FullName';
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
    isUndisclosed: {
      displayName: 'IsUndisclosed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nationalityCode: {
      displayName: 'NationalityCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownershipPercentage: {
      displayName: 'OwnershipPercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Record a formal beneficial-ownership disclosure filing for an undisclosed beneficial owner, updating the disclosure status and date.
   */
  export interface Params {
    readonly beneficiaryId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fullName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUndisclosed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nationalityCode: ActionParam.PrimitiveType<'string'>;

    readonly ownershipPercentage: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a formal beneficial-ownership disclosure filing for an undisclosed beneficial owner, updating the disclosure status and date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: discloseBeneficialOwner.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<discloseBeneficialOwner.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a formal beneficial-ownership disclosure filing for an undisclosed beneficial owner, updating the disclosure status and date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} beneficiaryId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [disclosureDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fullName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUndisclosed]
 * @param {ActionParam.PrimitiveType<"string">} nationalityCode
 * @param {ActionParam.PrimitiveType<"double">} ownershipPercentage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface discloseBeneficialOwner extends ActionDefinition<discloseBeneficialOwner.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'discloseBeneficialOwner';
    description: 'Record a formal beneficial-ownership disclosure filing for an undisclosed beneficial owner, updating the disclosure status and date.';
    displayName: 'Disclose Beneficial Owner';
    modifiedEntities: {
      MushtriBeneficiary: {
        created: true;
        modified: false;
      };
    };
    parameters: discloseBeneficialOwner.ParamsDefinition;
    rid: 'ri.action.disclose-beneficial-owner';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'disclose-beneficial-owner';

    signatures: discloseBeneficialOwner.Signatures;
  };
  apiName: 'discloseBeneficialOwner';
  type: 'action';
  unsanitizedApiName: 'disclose-beneficial-owner';
  osdkMetadata: typeof $osdkMetadata;
}

export const discloseBeneficialOwner: discloseBeneficialOwner = {
  apiName: 'discloseBeneficialOwner',
  type: 'action',
  unsanitizedApiName: 'disclose-beneficial-owner',
  osdkMetadata: $osdkMetadata,
};
