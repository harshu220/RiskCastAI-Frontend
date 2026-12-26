export type RiskType = "landslide" | "flood";

export type RiskFactorName =
  | "Rainfall"
  | "Soil Moisture"
  | "Slope Angle"
  | "Soil Type";

export interface RiskFactorContribution {
  factor: RiskFactorName;
  contribution: number | null;
}

export interface RiskPrediction {
  riskType: RiskType;
  score: number | null;
  riskLevel: string | null;
  factors: RiskFactorContribution[];
  generatedAt: string | null;
}

export async function fetchRiskPrediction(
  _riskType: RiskType,
): Promise<RiskPrediction> {
  throw new Error("Risk prediction backend integration is not configured.");
}
