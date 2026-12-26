export interface SensorReading {
  sensor: "rainfall" | "soilMoisture" | "groundTilt" | "waterLevel";
  value: number;
  unit: "mm" | "%" | "°" | "cm";
  recordedAt: string;
}

export interface SensorConnectionStatus {
  sensor: SensorReading["sensor"];
  connected: boolean;
  lastUpdated: string | null;
}

export interface SensorService {
  fetchLatestReadings(): Promise<SensorReading[]>;
  subscribeToReadings(onReading: (reading: SensorReading) => void): () => void;
  fetchConnectionStatus(): Promise<SensorConnectionStatus[]>;
}

function notConfigured(): Error {
  return new Error("Sensor backend integration is not configured.");
}

export const sensorService: SensorService = {
  async fetchLatestReadings() {
    throw notConfigured();
  },
  subscribeToReadings() {
    throw notConfigured();
  },
  async fetchConnectionStatus() {
    throw notConfigured();
  },
};
