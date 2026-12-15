import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagUndisclosedOwnership {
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
   * Mark a beneficial owner as requiring enhanced scrutiny due to non-disclosure of ownership in public filings.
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
     * Mark a beneficial owner as requiring enhanced scrutiny due to non-disclosure of ownership in public filings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagUndisclosedOwnership.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagUndisclosedOwnership.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a beneficial owner as requiring enhanced scrutiny due to non-disclosure of ownership in public filings.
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
export interface flagUndisclosedOwnership extends ActionDefinition<flagUndisclosedOwnership.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagUndisclosedOwnership';
    description: 'Mark a beneficial owner as requiring enhanced scrutiny due to non-disclosure of ownership in public filings.';
    displayName: 'Flag Undisclosed Ownership';
    modifiedEntities: {
      MushtriBeneficiary: {
        created: true;
        modified: false;
      };
    };
    parameters: flagUndisclosedOwnership.ParamsDefinition;
    rid: 'ri.action.flag-undisclosed-ownership';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-undisclosed-ownership';

    signatures: flagUndisclosedOwnership.Signatures;
  };
  apiName: 'flagUndisclosedOwnership';
  type: 'action';
  unsanitizedApiName: 'flag-undisclosed-ownership';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagUndisclosedOwnership: flagUndisclosedOwnership = {
  apiName: 'flagUndisclosedOwnership',
  type: 'action',
  unsanitizedApiName: 'flag-undisclosed-ownership',
  osdkMetadata: $osdkMetadata,
};
