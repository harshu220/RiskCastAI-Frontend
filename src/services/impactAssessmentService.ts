export type ImpactSeverity = "low" | "moderate" | "high" | "critical";

export interface ImpactMeasure {
  value: number | null;
  unit: string | null;
  severity: ImpactSeverity | null;
}

export interface AffectedLocation {
  locationId: string;
  locationName: string;
  locationType: "village" | "town" | "city" | "district";
  latitude: number | null;
  longitude: number | null;
  affectedPopulation: number | null;
  severity: ImpactSeverity | null;
  impactStatus: string | null;
}

export interface InfrastructureImpactData {
  buildings: number | null;
  roadsKm: number | null;
  bridges: number | null;
  schools: number | null;
  hospitals: number | null;
}

export interface AffectedAreaSummary {
  villagesAffected: number | null;
  populationAtRisk: number | null;
}

export type ImpactZoneType = "flood" | "landslide";

export interface ImpactZone {
  zoneId: string;
  type: ImpactZoneType;
  severity: ImpactSeverity | null;
  coordinates: { latitude: number; longitude: number }[];
}

export interface InfrastructureLocation {
  assetId: string;
  name: string;
  assetType: string;
  latitude: number | null;
  longitude: number | null;
  severity: ImpactSeverity | null;
}

export interface ImpactAssessmentData {
  environmentalImpact: ImpactMeasure | null;
  infrastructureImpact: ImpactMeasure | null;
  transportationImpact: ImpactMeasure | null;
  communityImpact: ImpactMeasure | null;
  affectedLocations: AffectedLocation[];
  affectedAreaSummary: AffectedAreaSummary;
  infrastructure: InfrastructureImpactData;
  impactZones: ImpactZone[];
  infrastructureLocations: InfrastructureLocation[];
  severity: ImpactSeverity | null;
  summary: string | null;
  analysisTimestamp: string | null;
  lastUpdatedTimestamp: string | null;
}

export async function fetchImpactAssessment(
  _location: string,
): Promise<ImpactAssessmentData> {
  throw new Error("Impact assessment backend integration is not configured.");
}
