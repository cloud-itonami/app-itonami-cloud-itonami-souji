import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateSafetyGate {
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
    enforcedSince: {
      displayName: 'EnforcedSince';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    invariantId: {
      displayName: 'InvariantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPermanent: {
      displayName: 'IsPermanent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ruleDescription: {
      displayName: 'RuleDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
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
   * Runs the permanent safety invariant check against a proposal to confirm no structural safety gate has been removed or bypassed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcedSince?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invariantId: ActionParam.PrimitiveType<'string'>;

    readonly isPermanent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ruleDescription: ActionParam.PrimitiveType<'string'>;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the permanent safety invariant check against a proposal to confirm no structural safety gate has been removed or bypassed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateSafetyGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateSafetyGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the permanent safety invariant check against a proposal to confirm no structural safety gate has been removed or bypassed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enforcedSince]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} invariantId
 * @param {ActionParam.PrimitiveType<"boolean">} [isPermanent]
 * @param {ActionParam.PrimitiveType<"string">} ruleDescription
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateSafetyGate extends ActionDefinition<validateSafetyGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateSafetyGate';
    description: 'Runs the permanent safety invariant check against a proposal to confirm no structural safety gate has been removed or bypassed.';
    displayName: 'Validate Safety Gate';
    modifiedEntities: {
      SafetyInvariant: {
        created: true;
        modified: false;
      };
    };
    parameters: validateSafetyGate.ParamsDefinition;
    rid: 'ri.action.validate-safety-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-safety-gate';

    signatures: validateSafetyGate.Signatures;
  };
  apiName: 'validateSafetyGate';
  type: 'action';
  unsanitizedApiName: 'validate-safety-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateSafetyGate: validateSafetyGate = {
  apiName: 'validateSafetyGate',
  type: 'action',
  unsanitizedApiName: 'validate-safety-gate',
  osdkMetadata: $osdkMetadata,
};
