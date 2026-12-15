import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runCleaningSimulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    avoidanceRate: {
      displayName: 'AvoidanceRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    batteryCapacityMah: {
      displayName: 'BatteryCapacityMah';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    coveragePercent: {
      displayName: 'CoveragePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
    floorAreaSquareMeters: {
      displayName: 'FloorAreaSquareMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obstacleCount: {
      displayName: 'ObstacleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    runId: {
      displayName: 'RunId';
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
   * Initiates a virtual cleaning simulation for a given design proposal, evaluating coverage, avoidance, and battery endurance.
   */
  export interface Params {
    readonly avoidanceRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly batteryCapacityMah?: ActionParam.PrimitiveType<'integer'> | null;

    readonly coveragePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floorAreaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly obstacleCount: ActionParam.PrimitiveType<'integer'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a virtual cleaning simulation for a given design proposal, evaluating coverage, avoidance, and battery endurance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runCleaningSimulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runCleaningSimulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a virtual cleaning simulation for a given design proposal, evaluating coverage, avoidance, and battery endurance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [avoidanceRate]
 * @param {ActionParam.PrimitiveType<"integer">} [batteryCapacityMah]
 * @param {ActionParam.PrimitiveType<"double">} [coveragePercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} floorAreaSquareMeters
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} obstacleCount
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runCleaningSimulation extends ActionDefinition<runCleaningSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runCleaningSimulation';
    description: 'Initiates a virtual cleaning simulation for a given design proposal, evaluating coverage, avoidance, and battery endurance.';
    displayName: 'Run Cleaning Simulation';
    modifiedEntities: {
      SimulationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: runCleaningSimulation.ParamsDefinition;
    rid: 'ri.action.run-cleaning-simulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-cleaning-simulation';

    signatures: runCleaningSimulation.Signatures;
  };
  apiName: 'runCleaningSimulation';
  type: 'action';
  unsanitizedApiName: 'run-cleaning-simulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runCleaningSimulation: runCleaningSimulation = {
  apiName: 'runCleaningSimulation',
  type: 'action',
  unsanitizedApiName: 'run-cleaning-simulation',
  osdkMetadata: $osdkMetadata,
};
