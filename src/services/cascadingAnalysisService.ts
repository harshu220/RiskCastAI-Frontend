export type CascadingEventType =
  | "heavyRainfall"
  | "landslideRisk"
  | "roadBlockage"
  | "riverObstruction"
  | "secondaryFlood";

export type CascadingSeverity = "low" | "moderate" | "high" | "critical";

export interface CascadingEvent {
  eventId: string;
  sequence: number;
  eventType: CascadingEventType;
  severity: CascadingSeverity | null;
  location: string | null;
  timestamp: string | null;
  impactStatus: string | null;
  description: string | null;
}

export interface CascadingImpactSummary {
  possibleCascadingEffects: string | null;
  environmentalImpact: string | null;
  infrastructureImpact: string | null;
  transportationImpact: string | null;
  communityImpact: string | null;
}

export interface CascadingAnalysisData {
  location: string | null;
  eventSequence: CascadingEvent[];
  summary: CascadingImpactSummary;
}

export async function fetchCascadingAnalysis(
  _location: string,
): Promise<CascadingAnalysisData> {
  throw new Error("Cascading analysis backend integration is not configured.");
}
