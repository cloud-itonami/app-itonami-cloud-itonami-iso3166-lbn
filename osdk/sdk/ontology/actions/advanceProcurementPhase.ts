import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceProcurementPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorityId: {
      displayName: 'AuthorityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    estimatedValueLbp: {
      displayName: 'EstimatedValueLbp';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isPublicProcurement: {
      displayName: 'IsPublicProcurement';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procurementId: {
      displayName: 'ProcurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tenderTitleArabic: {
      displayName: 'TenderTitleArabic';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderTitleLatin: {
      displayName: 'TenderTitleLatin';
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
   * Transition a procurement procedure to its next lifecycle phase, recording the transition timestamp and updating the current phase.
   */
  export interface Params {
    readonly authorityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly estimatedValueLbp: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublicProcurement?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procurementId: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tenderTitleArabic: ActionParam.PrimitiveType<'string'>;

    readonly tenderTitleLatin: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a procurement procedure to its next lifecycle phase, recording the transition timestamp and updating the current phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceProcurementPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceProcurementPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a procurement procedure to its next lifecycle phase, recording the transition timestamp and updating the current phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [authorityId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentPhase]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"double">} estimatedValueLbp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublicProcurement]
 * @param {ActionParam.PrimitiveType<"string">} procurementId
 * @param {ActionParam.PrimitiveType<"timestamp">} [publicationDate]
 * @param {ActionParam.PrimitiveType<"string">} tenderTitleArabic
 * @param {ActionParam.PrimitiveType<"string">} tenderTitleLatin
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceProcurementPhase extends ActionDefinition<advanceProcurementPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceProcurementPhase';
    description: 'Transition a procurement procedure to its next lifecycle phase, recording the transition timestamp and updating the current phase.';
    displayName: 'Advance Procurement Phase';
    modifiedEntities: {
      MunafaqahProcurement: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceProcurementPhase.ParamsDefinition;
    rid: 'ri.action.advance-procurement-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-procurement-phase';

    signatures: advanceProcurementPhase.Signatures;
  };
  apiName: 'advanceProcurementPhase';
  type: 'action';
  unsanitizedApiName: 'advance-procurement-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceProcurementPhase: advanceProcurementPhase = {
  apiName: 'advanceProcurementPhase',
  type: 'action',
  unsanitizedApiName: 'advance-procurement-phase',
  osdkMetadata: $osdkMetadata,
};
