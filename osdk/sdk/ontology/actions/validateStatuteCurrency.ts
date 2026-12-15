import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateStatuteCurrency {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enactmentDate: {
      displayName: 'EnactmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lawNumber: {
      displayName: 'LawNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lawTitleArabic: {
      displayName: 'LawTitleArabic';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lawTitleLatin: {
      displayName: 'LawTitleLatin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procurementId: {
      displayName: 'ProcurementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statuteId: {
      displayName: 'StatuteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Confirm whether a statute is currently in force by checking against the latest amendment records and issuing authority status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly lawNumber: ActionParam.PrimitiveType<'string'>;

    readonly lawTitleArabic: ActionParam.PrimitiveType<'string'>;

    readonly lawTitleLatin: ActionParam.PrimitiveType<'string'>;

    readonly procurementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly statuteId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirm whether a statute is currently in force by checking against the latest amendment records and issuing authority status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateStatuteCurrency.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateStatuteCurrency.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirm whether a statute is currently in force by checking against the latest amendment records and issuing authority status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enactmentDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [issuingAuthority]
 * @param {ActionParam.PrimitiveType<"string">} lawNumber
 * @param {ActionParam.PrimitiveType<"string">} lawTitleArabic
 * @param {ActionParam.PrimitiveType<"string">} lawTitleLatin
 * @param {ActionParam.PrimitiveType<"string">} [procurementId]
 * @param {ActionParam.PrimitiveType<"string">} statuteId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateStatuteCurrency extends ActionDefinition<validateStatuteCurrency.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateStatuteCurrency';
    description: 'Confirm whether a statute is currently in force by checking against the latest amendment records and issuing authority status.';
    displayName: 'Validate Statute Currency';
    modifiedEntities: {
      QanunStatute: {
        created: true;
        modified: false;
      };
    };
    parameters: validateStatuteCurrency.ParamsDefinition;
    rid: 'ri.action.validate-statute-currency';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-statute-currency';

    signatures: validateStatuteCurrency.Signatures;
  };
  apiName: 'validateStatuteCurrency';
  type: 'action';
  unsanitizedApiName: 'validate-statute-currency';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateStatuteCurrency: validateStatuteCurrency = {
  apiName: 'validateStatuteCurrency',
  type: 'action',
  unsanitizedApiName: 'validate-statute-currency',
  osdkMetadata: $osdkMetadata,
};
