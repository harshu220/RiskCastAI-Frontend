export type RiskZoneLevel = "high" | "moderate" | "low" | "safe";

export interface MapCoordinate {
  latitude: number;
  longitude: number;
}

export interface MapPath {
  id: string;
  coordinates: MapCoordinate[];
}

export interface GISRiskZone {
  id: string;
  level: RiskZoneLevel;
  boundary: MapCoordinate[];
}

export interface GISSensorMarker {
  sensorId: string;
  latitude: number;
  longitude: number;
  locationName: string;
  riskLevel: RiskZoneLevel;
  connected: boolean;
}

export interface GISInfrastructureMarker {
  id: string;
  type: string;
  location: MapCoordinate;
}

export interface GISMapData {
  riskZones: GISRiskZone[];
  sensors: GISSensorMarker[];
  roads: MapPath[];
  rivers: MapPath[];
  infrastructure: GISInfrastructureMarker[];
}

export async function fetchGISMapData(
  _location: string,
): Promise<GISMapData> {
  throw new Error("GIS backend integration is not configured.");
}

export function subscribeToGISMapUpdates(
  _location: string,
  _onUpdate: (data: GISMapData) => void,
): () => void {
  throw new Error("GIS real-time integration is not configured.");
}
