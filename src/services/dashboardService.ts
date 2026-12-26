import type { AlertNotification } from "./alertsService";
import type { GISMapData } from "./gisMapService";

export interface DashboardRiskTrendPoint {
  timestamp: string;
  flood: number | null;
  landslide: number | null;
  overall: number | null;
}

export interface DashboardData {
  location: string;
  currentRiskLevel: string | null;
  rainfall: number | null;
  soilMoisture: number | null;
  waterLevel: number | null;
  riskTrend: DashboardRiskTrendPoint[];
  recentAlerts: AlertNotification[];
  riskMap: GISMapData | null;
}

export type DashboardLocation = "Kolhapur" | "Sangli";

export const dashboardLocations: readonly DashboardLocation[] = [
  "Kolhapur",
  "Sangli",
];

export async function fetchDashboardData(
  _location: string,
): Promise<DashboardData> {
  throw new Error("Dashboard backend integration is not configured.");
}
