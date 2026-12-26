export type ReportCategory =
  | "risk-summary"
  | "landslide-analysis"
  | "flood-assessment"
  | "sensor-history";

export type ReportDataValue = string | number | boolean | null;

export interface ReportRecord {
  id: string;
  category: ReportCategory;
  name: string;
  createdAt: string | null;
  data: Record<string, ReportDataValue> | null;
}

export type PredictionType = "flood" | "landslide";

export interface PredictionHistoryRecord {
  id: string;
  predictionType: PredictionType;
  riskLevel: string | null;
  location: string | null;
  timestamp: string | null;
}

export interface SensorHistoryRecord {
  id: string;
  rainfall: number | null;
  soilMoisture: number | null;
  groundTilt: number | null;
  waterLevel: number | null;
  timestamp: string | null;
}

export async function fetchReports(): Promise<ReportRecord[]> {
  throw new Error("Reports backend integration is not configured.");
}

export async function fetchPredictionHistory(): Promise<
  PredictionHistoryRecord[]
> {
  throw new Error("Prediction history backend integration is not configured.");
}

export async function fetchSensorHistory(): Promise<SensorHistoryRecord[]> {
  throw new Error("Sensor history backend integration is not configured.");
}
