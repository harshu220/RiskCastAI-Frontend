export type AlertCategory = "landslide" | "flood" | "weather";

export type AlertSeverity = "low" | "moderate" | "high" | "critical";

export interface AlertNotification {
  id: string;
  category: AlertCategory;
  title: string;
  location: string | null;
  description: string | null;
  timestamp: string | null;
  severity: AlertSeverity | null;
}

export async function fetchAlerts(): Promise<AlertNotification[]> {
  throw new Error("Alerts backend integration is not configured.");
}

export function subscribeToAlerts(
  _onAlert: (alert: AlertNotification) => void,
): () => void {
  throw new Error("Real-time alerts integration is not configured.");
}
