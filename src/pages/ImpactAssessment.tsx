import { useMap } from "react-leaflet";
import {
  CircleMarker,
  MapContainer,
  Polygon,
  Popup,
  TileLayer,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import {
  Activity,
  Building2,
  Clock3,
  CloudRain,
  Droplets,
  MapPin,
  Route,
  Users,
} from "lucide-react";
import type {
  ImpactAssessmentData,
  ImpactMeasure,
} from "../services/impactAssessmentService";

const impactCategories = [
  {
    title: "Environmental Impact",
    dataKey: "environmentalImpact",
    icon: CloudRain,
    accent: "text-cyan-300",
    tint: "border-cyan-400/25",
  },
  {
    title: "Infrastructure Impact",
    dataKey: "infrastructureImpact",
    icon: Building2,
    accent: "text-blue-300",
    tint: "border-blue-400/25",
  },
  {
    title: "Transportation Impact",
    dataKey: "transportationImpact",
    icon: Route,
    accent: "text-amber-300",
    tint: "border-amber-400/25",
  },
  {
    title: "Community Impact",
    dataKey: "communityImpact",
    icon: Users,
    accent: "text-violet-300",
    tint: "border-violet-400/25",
  },
] as const;

const regionCenter: [number, number] = [16.78, 74.4];

type CoordinateCandidate = {
  latitude: number | null;
  longitude: number | null;
};

interface ImpactAssessmentProps {
  data?: ImpactAssessmentData | null;
  loading?: boolean;
  error?: string | null;
}

function hasValidCoordinates<T extends CoordinateCandidate>(
  point: T,
): point is T & { latitude: number; longitude: number } {
  return (
    typeof point.latitude === "number" &&
    typeof point.longitude === "number" &&
    Number.isFinite(point.latitude) &&
    Number.isFinite(point.longitude) &&
    point.latitude >= -90 &&
    point.latitude <= 90 &&
    point.longitude >= -180 &&
    point.longitude <= 180
  );
}

function toLatLng(point: {
  latitude: number;
  longitude: number;
}): [number, number] {
  return [point.latitude, point.longitude];
}

function formatNumber(value: number | null, unit?: string): string {
  if (value === null || !Number.isFinite(value)) {
    return "--";
  }
  return `${value.toLocaleString("en-IN")}${unit ? ` ${unit}` : ""}`;
}

function formatImpactMeasure(measure: ImpactMeasure | null | undefined): string {
  if (!measure || measure.value === null) {
    return "--";
  }
  return formatNumber(measure.value, measure.unit ?? undefined);
}

function MapZoomControls() {
  const map = useMap();

  return (
    <div className="absolute right-2 top-2 z-[1000] flex flex-col overflow-hidden rounded-lg border border-cyan-400/30 shadow-lg">
      <button
        aria-label="Zoom in on impact map"
        className="bg-[#071527]/95 px-3 py-1.5 text-lg leading-5 text-cyan-200 hover:bg-cyan-900/80"
        onClick={(event) => {
          event.stopPropagation();
          map.zoomIn();
        }}
        type="button"
      >
        +
      </button>
      <button
        aria-label="Zoom out on impact map"
        className="border-t border-cyan-400/20 bg-[#071527]/95 px-3 py-1.5 text-lg leading-5 text-cyan-200 hover:bg-cyan-900/80"
        onClick={(event) => {
          event.stopPropagation();
          map.zoomOut();
        }}
        type="button"
      >
        −
      </button>
    </div>
  );
}

function ImpactMap({
  data,
  loading,
  error,
}: {
  data: ImpactAssessmentData | null;
  loading: boolean;
  error: string | null;
}) {
  const affectedLocations =
    data?.affectedLocations.filter(hasValidCoordinates) ?? [];
  const infrastructureLocations =
    data?.infrastructureLocations.filter(hasValidCoordinates) ?? [];
  const zones = (data?.impactZones ?? []).flatMap((zone) => {
    const positions = zone.coordinates
      .filter(hasValidCoordinates)
      .map(toLatLng);
    return positions.length >= 3 ? [{ zone, positions }] : [];
  });
  const hasMapData =
    affectedLocations.length > 0 ||
    infrastructureLocations.length > 0 ||
    zones.length > 0;
  const statusMessage = loading
    ? "Loading backend GIS data"
    : error
      ? `GIS data error: ${error}`
      : data
        ? hasMapData
          ? null
          : "No valid GIS overlays or markers are available"
        : "Waiting for backend GIS data";

  return (
    <div className="relative h-[220px] overflow-hidden rounded-xl border border-cyan-400/20 bg-[#071527] sm:h-[240px]">
      <MapContainer
        center={regionCenter}
        className="!h-full !w-full"
        maxZoom={18}
        minZoom={7}
        scrollWheelZoom
        zoom={9}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapZoomControls />
        {zones.map(({ zone, positions }) => {
          const color = zone.type === "flood" ? "#38bdf8" : "#fb923c";
          return (
            <Polygon
              key={zone.zoneId}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: 0.28,
                weight: 2,
              }}
              positions={positions}
            >
              <Popup>
                {zone.type === "flood" ? "Flood" : "Landslide"} impact zone
                {" · Severity: "}
                {zone.severity ?? "--"}
              </Popup>
            </Polygon>
          );
        })}
        {affectedLocations.map((location) => (
          <CircleMarker
            center={toLatLng(location)}
            key={location.locationId}
            pathOptions={{
              color: "#22d3ee",
              fillColor: "#0891b2",
              fillOpacity: 0.9,
            }}
            radius={8}
          >
            <Popup>
              {location.locationName}
              {" · Severity: "}
              {location.severity ?? "--"}
            </Popup>
          </CircleMarker>
        ))}
        {infrastructureLocations.map((asset) => (
          <CircleMarker
            center={toLatLng(asset)}
            key={asset.assetId}
            pathOptions={{
              color: "#a5b4fc",
              fillColor: "#6366f1",
              fillOpacity: 0.9,
            }}
            radius={6}
          >
            <Popup>
              {asset.name}
              {" · "}
              {asset.assetType}
              {" · Severity: "}
              {asset.severity ?? "--"}
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
      {statusMessage && (
        <div
          className={`absolute bottom-2 left-2 z-[1000] max-w-[calc(100%-16px)] rounded-md border px-2.5 py-1.5 text-[11px] shadow ${
            error
              ? "border-rose-300/30 bg-[#1d1018]/95 text-rose-100"
              : "border-cyan-300/20 bg-[#071527]/90 text-cyan-100"
          }`}
          role={error ? "alert" : "status"}
        >
          {statusMessage}
        </div>
      )}
    </div>
  );
}

export default function ImpactAssessment({
  data = null,
  loading = false,
  error = null,
}: ImpactAssessmentProps) {
  const headerStatus = loading
    ? "Loading impact data"
    : error
      ? "Impact data unavailable"
      : data
        ? "Impact data received"
        : "Waiting for impact data";

  const affectedAreaMetrics = [
    {
      label: "Villages affected",
      value: data?.affectedAreaSummary.villagesAffected ?? null,
    },
    {
      label: "Population at risk",
      value: data?.affectedAreaSummary.populationAtRisk ?? null,
    },
    { label: "Buildings", value: data?.infrastructure.buildings ?? null },
    { label: "Roads", value: data?.infrastructure.roadsKm ?? null, unit: "km" },
    { label: "Bridges", value: data?.infrastructure.bridges ?? null },
    { label: "Schools", value: data?.infrastructure.schools ?? null },
    { label: "Hospitals", value: data?.infrastructure.hospitals ?? null },
  ];

  const publicFacilities =
    data?.infrastructure.schools !== null &&
    data?.infrastructure.schools !== undefined &&
    data?.infrastructure.hospitals !== null &&
    data?.infrastructure.hospitals !== undefined
      ? data.infrastructure.schools + data.infrastructure.hospitals
      : null;

  const infrastructureMetrics = [
    { label: "Roads", value: data?.infrastructure.roadsKm ?? null, unit: "km" },
    { label: "Bridges", value: data?.infrastructure.bridges ?? null },
    { label: "Public facilities", value: publicFacilities },
  ];

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-400">
          Review potential impacts when verified assessment data is available.
        </p>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/5 px-3 py-1.5 text-xs text-amber-100/90">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
          {headerStatus}
        </span>
      </div>

      <section
        aria-label="Impact categories"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {impactCategories.map(({ title, dataKey, icon: Icon, accent, tint }) => {
          const measure = data?.[dataKey] ?? null;
          const status = measure?.severity
            ? `Severity: ${measure.severity}`
            : measure?.value !== null && measure?.value !== undefined
              ? "Assessment available"
              : "Waiting for data";

          return (
            <article
              className={`rounded-2xl border ${tint} bg-[#0a192d] p-5 shadow-[0_0_20px_#00d9ff08]`}
              key={title}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-slate-200">
                    {title}
                  </h2>
                  <p className="mt-4 text-3xl font-semibold tracking-tight text-white">
                    {formatImpactMeasure(measure)}
                  </p>
                </div>
                <span className="rounded-xl border border-white/5 bg-[#071527] p-3">
                  <Icon className={accent} size={22} />
                </span>
              </div>
              <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                {status}
              </p>
            </article>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <article className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-5 shadow-[0_0_24px_#00d9ff0b] sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">Affected Areas</h2>
              <p className="mt-1 text-xs text-slate-500">
                Verified area and exposure counts
              </p>
            </div>
            <MapPin className="text-cyan-300" size={20} />
          </div>
          <div className="divide-y divide-white/5">
            {affectedAreaMetrics.map((metric) => (
              <div
                className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
                key={metric.label}
              >
                <span className="text-sm text-slate-300">{metric.label}</span>
                <span className="min-w-16 text-right text-sm font-semibold text-slate-500">
                  {formatNumber(metric.value, metric.unit)}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-xl border border-cyan-400/10 bg-cyan-400/[0.03] px-3 py-2.5 text-xs text-slate-500">
            Affected areas will be listed after verified location data is
            received.
          </p>
        </article>

        <article className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-5 shadow-[0_0_24px_#00d9ff0b] sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">
                Infrastructure Exposure
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                OpenStreetMap · Kolhapur and Sangli region
              </p>
            </div>
            <Building2 className="text-cyan-300" size={20} />
          </div>

          <ImpactMap data={data} loading={loading} error={error} />

          <div className="mt-4 divide-y divide-white/5">
            {infrastructureMetrics.map((metric) => (
              <div
                className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
                key={metric.label}
              >
                <span className="text-sm text-slate-300">{metric.label}</span>
                <span className="min-w-12 text-right text-sm font-semibold text-slate-500">
                  {formatNumber(metric.value, metric.unit)}
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-5 shadow-[0_0_24px_#00d9ff0b] sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-white">Impact Summary</h2>
            <p className="mt-1 text-xs text-slate-500">
              Summary and severity will be generated from verified assessment
              data.
            </p>
          </div>
          <span className="rounded-lg border border-slate-700 bg-[#071527] px-3 py-1.5 text-xs text-slate-400">
            Severity: {data?.severity ?? "--"}
          </span>
        </div>
        <div className="mt-4 flex flex-col gap-4 rounded-xl border border-cyan-400/10 bg-cyan-400/[0.03] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Activity className="mt-0.5 shrink-0 text-cyan-300" size={19} />
            <div>
              <p className="text-sm font-medium text-slate-200">
                {error ? "Impact assessment unavailable" : "Impact summary"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {data?.summary ?? "Waiting for data"}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 text-xs text-slate-500">
            <Clock3 size={15} />
            Last updated:{" "}
            {data?.lastUpdatedTimestamp ?? data?.analysisTimestamp ?? "--"}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 border-t border-white/5 pt-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Droplets className="text-cyan-300" size={14} />
            Environmental data: {formatImpactMeasure(data?.environmentalImpact)}
          </span>
          <span className="flex items-center gap-1.5">
            <Route className="text-cyan-300" size={14} />
            Transportation data: {formatImpactMeasure(data?.transportationImpact)}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="text-cyan-300" size={14} />
            Community data: {formatImpactMeasure(data?.communityImpact)}
          </span>
        </div>
      </section>
    </div>
  );
}
