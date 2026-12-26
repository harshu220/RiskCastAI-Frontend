import { useMemo } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CloudRain,
  Droplets,
  MapPin,
  Mountain,
  Waves,
} from "lucide-react";
import {
  CircleMarker,
  MapContainer,
  Polygon,
  TileLayer,
} from "react-leaflet";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import "leaflet/dist/leaflet.css";
import "./Dashboard.css";
import type { AlertNotification } from "../services/alertsService";
import type {
  DashboardData,
  DashboardLocation,
} from "../services/dashboardService";
import type { RiskZoneLevel } from "../services/gisMapService";

interface DashboardProps {
  data?: DashboardData | null;
  location: DashboardLocation;
}

const locations: Record<DashboardLocation, [number, number]> = {
  Kolhapur: [16.705, 74.2433],
  Sangli: [16.8524, 74.5815],
};

const mapRiskColors: Record<RiskZoneLevel, string> = {
  high: "#ef4444",
  moderate: "#f59e0b",
  low: "#facc15",
  safe: "#34d399",
};

const severityStyles: Record<string, string> = {
  low: "text-cyan-200",
  moderate: "text-amber-300",
  high: "text-orange-300",
  critical: "text-red-300",
};

function isValidNumber(value: number | null | undefined): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isValidRiskScore(value: number | null | undefined): value is number {
  return isValidNumber(value) && value >= 0 && value <= 100;
}

function isValidSensorValue(
  value: number | null | undefined,
  unit: string,
): value is number {
  return (
    isValidNumber(value) &&
    value >= 0 &&
    (unit !== "%" || value <= 100)
  );
}

function isValidCoordinate(latitude: number, longitude: number) {
  return (
    Number.isFinite(latitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    Number.isFinite(longitude) &&
    longitude >= -180 &&
    longitude <= 180
  );
}

function formatValue(value: number | null | undefined, unit: string) {
  return isValidSensorValue(value, unit) ? `${value} ${unit}` : `-- ${unit}`;
}

function getAlertTimestamp(alert: AlertNotification) {
  if (!alert.timestamp) return "--";

  const parsed = new Date(alert.timestamp);
  return Number.isNaN(parsed.getTime())
    ? alert.timestamp
    : parsed.toLocaleString("en-IN", {
        dateStyle: "short",
        timeStyle: "short",
      });
}

function DashboardMap({
  location,
  riskMap,
}: {
  location: keyof typeof locations;
  riskMap: DashboardData["riskMap"];
}) {
  const hasMapData = Boolean(
    riskMap &&
      (riskMap.riskZones.length > 0 ||
        riskMap.sensors.length > 0 ||
        riskMap.infrastructure.length > 0),
  );
  const center = locations[location] as [number, number];

  return (
    <div className="relative h-[230px] overflow-hidden rounded-xl border border-cyan-400/20 bg-[#071523] sm:h-[270px]">
      <MapContainer
        center={center}
        className="dashboard-map h-full w-full"
        key={location}
        scrollWheelZoom={false}
        zoom={11}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {riskMap?.riskZones.map((zone) => {
          const positions = zone.boundary
            .filter(
              (point) =>
                isValidCoordinate(point.latitude, point.longitude),
            )
            .map(
              (point): [number, number] => [
                point.latitude,
                point.longitude,
              ],
            );
          if (positions.length < 3) return null;

          return (
            <Polygon
              key={zone.id}
              pathOptions={{
                color: mapRiskColors[zone.level],
                fillColor: mapRiskColors[zone.level],
                fillOpacity: 0.3,
                weight: 2,
              }}
              positions={positions}
            />
          );
        })}
        {riskMap?.sensors.map((sensor) =>
          isValidCoordinate(sensor.latitude, sensor.longitude) ? (
            <CircleMarker
              center={[sensor.latitude, sensor.longitude]}
              key={sensor.sensorId}
              pathOptions={{
                color: "#67e8f9",
                fillColor: "#0891b2",
                fillOpacity: 0.9,
              }}
              radius={6}
            />
          ) : null,
        )}
      </MapContainer>
      {!hasMapData && (
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-cyan-300/25 bg-[#06182e]/90 px-3 py-2 text-xs text-cyan-100 shadow-lg">
          Waiting for backend GIS data
        </div>
      )}
    </div>
  );
}

function SensorCard({
  title,
  value,
  unit,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: number | null | undefined;
  unit: string;
  icon: typeof CloudRain;
  iconClass: string;
}) {
  const available = isValidSensorValue(value, unit);

  return (
    <section className="flex min-h-[112px] items-center gap-3 rounded-xl border border-cyan-400/35 bg-[#07182b] p-3 shadow-[0_0_16px_#00d9ff13] sm:p-4">
      <span className={`shrink-0 rounded-lg bg-cyan-400/10 p-2.5 ${iconClass}`}>
        <Icon aria-hidden="true" size={27} />
      </span>
      <div className="min-w-0">
        <h2 className="text-xs font-medium text-slate-300 sm:text-sm">{title}</h2>
        <p className="mt-1 text-xl font-bold text-white sm:text-2xl">
          {formatValue(value, unit)}
        </p>
        <p className="mt-1 truncate text-[10px] text-slate-500 sm:text-xs">
          {available ? "Latest reading" : "Waiting for backend data"}
        </p>
      </div>
    </section>
  );
}

function AlertRow({ alert }: { alert: AlertNotification }) {
  const categoryIcon =
    alert.category === "landslide"
      ? Mountain
      : alert.category === "flood"
        ? Waves
        : CloudRain;
  const Icon = categoryIcon;

  return (
    <li className="flex gap-3 border-b border-cyan-300/10 py-3 last:border-0">
      <span className="mt-0.5 rounded-lg bg-cyan-400/10 p-2 text-cyan-300">
        <Icon aria-hidden="true" size={16} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <h3 className="text-xs font-medium text-slate-100 sm:text-sm">
            {alert.title}
          </h3>
          <span
            className={`text-[10px] capitalize ${
              alert.severity
                ? severityStyles[alert.severity]
                : "text-slate-500"
            }`}
          >
            {alert.severity ?? "Severity --"}
          </span>
        </div>
        <p className="mt-1 truncate text-xs text-slate-400">
          {alert.location ?? "Location --"}
          {alert.description ? ` · ${alert.description}` : ""}
        </p>
        <time className="mt-1 block text-[10px] text-slate-500">
          {getAlertTimestamp(alert)}
        </time>
      </div>
    </li>
  );
}

export default function Dashboard({
  data = null,
  location,
}: DashboardProps) {
  const activeData = data?.location === location ? data : null;
  const chartData = useMemo(
    () =>
      (activeData?.riskTrend ?? [])
        .filter((point) => point.timestamp.trim().length > 0)
        .map((point) => ({
          ...point,
          flood: isValidRiskScore(point.flood) ? point.flood : null,
          landslide: isValidRiskScore(point.landslide)
            ? point.landslide
            : null,
          overall: isValidRiskScore(point.overall) ? point.overall : null,
        })),
    [activeData],
  );
  const riskLevel = activeData?.currentRiskLevel?.trim() || "--";
  const alerts = activeData?.recentAlerts ?? [];

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-4">
      <section
        aria-label="Current monitoring summary"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        <section className="flex min-h-[112px] items-center gap-3 rounded-xl border border-cyan-400/45 bg-[#07182b] p-3 shadow-[0_0_18px_#00d9ff18] sm:p-4">
          <div
            aria-hidden="true"
            className="flex h-[60px] w-[66px] shrink-0 items-center justify-center"
          >
            <svg className="h-full w-full" viewBox="0 0 72 56">
              <path
                d="M8 46a28 28 0 0 1 56 0"
                fill="none"
                stroke="#16445c"
                strokeLinecap="round"
                strokeWidth="8"
              />
              <path
                d="M8 46a28 28 0 0 1 56 0"
                fill="none"
                stroke="#22d3ee"
                strokeDasharray="1 100"
                strokeLinecap="round"
                strokeWidth="8"
              />
              <circle cx="36" cy="45" r="4" fill="#67e8f9" />
            </svg>
          </div>
          <div className="min-w-0">
            <h2 className="text-xs font-medium text-slate-300 sm:text-sm">
              Current Risk Level
            </h2>
            <p className="mt-1 truncate text-xl font-bold text-cyan-200 sm:text-2xl">
              {riskLevel}
            </p>
            <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
              {activeData?.currentRiskLevel
                ? "Latest assessment"
                : "Waiting for backend data"}
            </p>
          </div>
        </section>
        <SensorCard
          icon={CloudRain}
          iconClass="text-cyan-300"
          title="Rainfall"
          unit="mm"
          value={activeData?.rainfall}
        />
        <SensorCard
          icon={Droplets}
          iconClass="text-blue-300"
          title="Soil Moisture"
          unit="%"
          value={activeData?.soilMoisture}
        />
        <SensorCard
          icon={Waves}
          iconClass="text-cyan-200"
          title="Water Level"
          unit="cm"
          value={activeData?.waterLevel}
        />
      </section>

      <section className="grid grid-cols-1 gap-3 xl:grid-cols-[1.15fr_0.9fr_1fr]">
        <section className="min-w-0 rounded-xl border border-cyan-400/35 bg-[#07182b] p-3 shadow-[0_0_16px_#00d9ff13] sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-white sm:text-base">
                Risk Map
              </h2>
              <p className="text-[10px] text-slate-500 sm:text-xs">
                {location}
              </p>
            </div>
            <MapPin aria-hidden="true" className="text-cyan-300" size={18} />
          </div>
          <DashboardMap location={location} riskMap={activeData?.riskMap ?? null} />
        </section>

        <section className="min-w-0 rounded-xl border border-cyan-400/35 bg-[#07182b] p-3 shadow-[0_0_16px_#00d9ff13] sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-white sm:text-base">
                Risk Trend
              </h2>
              <p className="text-[10px] text-slate-500 sm:text-xs">
                Last 24 Hours
              </p>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className="text-cyan-300"
              size={18}
            />
          </div>
          <div className="relative h-[230px] sm:h-[270px]">
            <ResponsiveContainer height="100%" width="100%">
              <LineChart data={chartData} margin={{ top: 8, right: 4, bottom: 0, left: -18 }}>
                <CartesianGrid stroke="#164052" strokeDasharray="3 4" />
                <XAxis
                  axisLine={{ stroke: "#31566a" }}
                  dataKey="timestamp"
                  tick={{ fill: "#8295a8", fontSize: 9 }}
                  tickLine={false}
                />
                <YAxis
                  axisLine={false}
                  domain={[0, 100]}
                  tick={{ fill: "#8295a8", fontSize: 9 }}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "#07182b",
                    border: "1px solid #22d3ee55",
                    borderRadius: 8,
                    color: "#e2e8f0",
                    fontSize: 11,
                  }}
                />
                <Line
                  connectNulls={false}
                  dataKey="flood"
                  dot={false}
                  name="Flood"
                  stroke="#22d3ee"
                  strokeWidth={2}
                  type="monotone"
                />
                <Line
                  connectNulls={false}
                  dataKey="landslide"
                  dot={false}
                  name="Landslide"
                  stroke="#facc15"
                  strokeWidth={2}
                  type="monotone"
                />
                <Line
                  connectNulls={false}
                  dataKey="overall"
                  dot={false}
                  name="Overall"
                  stroke="#f472b6"
                  strokeWidth={2}
                  type="monotone"
                />
              </LineChart>
            </ResponsiveContainer>
            {chartData.length === 0 && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="rounded-lg border border-cyan-300/20 bg-[#07182b]/90 px-3 py-2 text-xs text-slate-400">
                  Waiting for backend data
                </span>
              </div>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-400">
            <span className="text-cyan-300">● Flood</span>
            <span className="text-amber-300">● Landslide</span>
            <span className="text-pink-300">● Overall</span>
          </div>
        </section>

        <section className="min-w-0 rounded-xl border border-cyan-400/35 bg-[#07182b] p-3 shadow-[0_0_16px_#00d9ff13] sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-white sm:text-base">
              Recent Alerts
            </h2>
            <AlertTriangle
              aria-hidden="true"
              className="text-cyan-300"
              size={18}
            />
          </div>
          {alerts.length > 0 ? (
            <ul className="max-h-[270px] overflow-y-auto">
              {alerts.map((alert) => (
                <AlertRow alert={alert} key={alert.id} />
              ))}
            </ul>
          ) : (
            <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
              <AlertTriangle
                aria-hidden="true"
                className="text-slate-500"
                size={30}
              />
              <p className="mt-3 text-sm text-slate-300">
                Waiting for backend alerts
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Recent alerts will appear here when available.
              </p>
            </div>
          )}
        </section>
      </section>
    </div>
  );
}
