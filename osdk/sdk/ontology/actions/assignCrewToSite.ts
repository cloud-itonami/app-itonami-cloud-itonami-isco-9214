import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToSite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaSquareMeters: {
      displayName: 'AreaSquareMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    climateZone: {
      displayName: 'ClimateZone';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    soilType: {
      displayName: 'SoilType';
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
   * Assign a qualified crew member to a garden site for scheduled operations.
   */
  export interface Params {
    readonly areaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly climateZone?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspection?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly siteId: ActionParam.PrimitiveType<'string'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly soilType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a qualified crew member to a garden site for scheduled operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToSite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToSite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a qualified crew member to a garden site for scheduled operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaSquareMeters
 * @param {ActionParam.PrimitiveType<"string">} [climateZone]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspection]
 * @param {ActionParam.PrimitiveType<"string">} siteId
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"string">} soilType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToSite extends ActionDefinition<assignCrewToSite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToSite';
    description: 'Assign a qualified crew member to a garden site for scheduled operations.';
    displayName: 'Assign Crew to Site';
    modifiedEntities: {
      GardenSite: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToSite.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-site';

    signatures: assignCrewToSite.Signatures;
  };
  apiName: 'assignCrewToSite';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToSite: assignCrewToSite = {
  apiName: 'assignCrewToSite',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-site',
  osdkMetadata: $osdkMetadata,
};
