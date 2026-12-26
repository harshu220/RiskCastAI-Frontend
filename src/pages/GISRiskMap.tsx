import { useState } from "react";
import {
  Building2,
  Layers3,
  MapPin,
  Minus,
  Plus,
} from "lucide-react";
import { illustrativeMarkerPositions } from "../data/gisMapIllustration";

type LayerKey = "riskZones" | "sensors" | "roads" | "rivers" | "infrastructure";

const locations = ["Kolhapur", "Sangli", "Satara", "Pune"];

const layerOptions: { key: LayerKey; label: string }[] = [
  { key: "riskZones", label: "Risk Zone" },
  { key: "sensors", label: "Sensors" },
  { key: "roads", label: "Roads" },
  { key: "rivers", label: "Rivers" },
  { key: "infrastructure", label: "Infrastructure" },
];

const riskLegend = [
  { label: "High", color: "bg-red-500" },
  { label: "Moderate", color: "bg-orange-400" },
  { label: "Low", color: "bg-yellow-300" },
  { label: "Safe", color: "bg-emerald-400" },
];

export default function GISRiskMap() {
  const [location, setLocation] = useState("Kolhapur");
  const [zoom, setZoom] = useState(1);
  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    riskZones: true,
    sensors: true,
    roads: true,
    rivers: true,
    infrastructure: true,
  });

  const toggleLayer = (key: LayerKey) => {
    setLayers((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-slate-400">
            Geographic information and illustrative layer controls
          </p>
        </div>
        <label className="flex w-full items-center gap-2 rounded-xl border border-cyan-400/30 bg-[#0b1c32] px-3 py-2.5 text-sm text-slate-300 shadow-[0_0_16px_#00d9ff0a] sm:w-auto">
          <MapPin className="text-cyan-300" size={17} aria-hidden="true" />
          <span className="sr-only">Map location</span>
          <select
            aria-label="Map location"
            className="min-w-0 flex-1 cursor-pointer bg-transparent text-white outline-none sm:w-32"
            onChange={(event) => setLocation(event.target.value)}
            value={location}
          >
            {locations.map((item) => (
              <option className="bg-[#0b1c32]" key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
        <section className="min-w-0 rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-3 shadow-[0_0_24px_#00d9ff0b] sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-3">
              <span className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-2 text-cyan-300">
                <Layers3 size={18} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-white">
                  {location} Region
                </h2>
                <p className="text-xs text-slate-500">
                  Illustrative map preview
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden text-xs text-slate-500 sm:inline">
                Zoom {Math.round(zoom * 100)}%
              </span>
              <button
                aria-label="Zoom out"
                className="rounded-lg border border-cyan-400/20 bg-[#0c2036] p-2 text-cyan-200 transition hover:border-cyan-300/60 disabled:cursor-not-allowed disabled:opacity-40"
                disabled={zoom <= 0.8}
                onClick={() => setZoom((current) => Math.max(0.8, current - 0.1))}
                type="button"
              >
                <Minus size={17} />
              </button>
              <button
                aria-label="Zoom in"
                className="rounded-lg border border-cyan-400/20 bg-[#0c2036] p-2 text-cyan-200 transition hover:border-cyan-300/60 disabled:cursor-not-allowed disabled:opacity-40"
                disabled={zoom >= 1.5}
                onClick={() => setZoom((current) => Math.min(1.5, current + 0.1))}
                type="button"
              >
                <Plus size={17} />
              </button>
            </div>
          </div>

          <div className="relative h-[360px] overflow-hidden rounded-xl border border-cyan-400/15 bg-[#061820] sm:h-[480px]">
            <div
              className="absolute inset-0 transition-transform duration-200"
              style={{ transform: `scale(${zoom})` }}
            >
              <svg
                aria-label={`Illustrative placeholder map centered on ${location}`}
                className="h-full w-full"
                preserveAspectRatio="xMidYMid slice"
                role="img"
                viewBox="0 0 760 520"
              >
                <defs>
                  <pattern
                    height="34"
                    id="map-grid"
                    patternUnits="userSpaceOnUse"
                    width="34"
                  >
                    <path
                      d="M 34 0 L 0 0 0 34"
                      fill="none"
                      stroke="#4aa5a0"
                      strokeOpacity="0.11"
                      strokeWidth="1"
                    />
                  </pattern>
                  <radialGradient id="map-glow">
                    <stop offset="0%" stopColor="#0d4439" />
                    <stop offset="100%" stopColor="#071820" />
                  </radialGradient>
                </defs>
                <rect fill="url(#map-glow)" height="520" width="760" />
                <rect fill="url(#map-grid)" height="520" width="760" />
                <path
                  d="M80 82 L176 52 L265 75 L333 46 L420 80 L512 56 L665 91 L701 180 L674 255 L711 331 L646 430 L548 457 L466 432 L379 466 L284 430 L204 448 L108 385 L82 298 L51 210 Z"
                  fill="#153d32"
                  fillOpacity="0.64"
                  stroke="#53a991"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                />
                <path
                  d="M117 129 C212 104 239 174 320 142 S438 111 507 159 596 154 666 122"
                  fill="none"
                  stroke="#77a76b"
                  strokeOpacity="0.22"
                  strokeWidth="26"
                />
                <path
                  d="M108 341 C199 300 267 348 337 306 S472 282 540 325 619 364 682 304"
                  fill="none"
                  stroke="#77a76b"
                  strokeOpacity="0.19"
                  strokeWidth="34"
                />

                {layers.riskZones && (
                  <g aria-label="Illustrative risk zone shapes">
                    <path
                      d="M410 104 C456 85 510 106 523 144 C535 179 501 201 467 195 C434 189 392 155 410 104Z"
                      fill="#ef4444"
                      fillOpacity="0.63"
                    />
                    <path
                      d="M291 212 C324 184 376 192 386 226 C398 262 368 285 331 278 C296 273 270 246 291 212Z"
                      fill="#fb923c"
                      fillOpacity="0.6"
                    />
                    <path
                      d="M496 290 C527 264 568 276 574 310 C581 342 555 362 525 352 C492 342 474 315 496 290Z"
                      fill="#facc15"
                      fillOpacity="0.55"
                    />
                    <path
                      d="M183 302 C210 278 251 294 255 325 C259 354 233 370 204 359 C175 349 163 321 183 302Z"
                      fill="#34d399"
                      fillOpacity="0.48"
                    />
                  </g>
                )}

                {layers.roads && (
                  <g
                    fill="none"
                    stroke="#e8c978"
                    strokeDasharray="7 7"
                    strokeOpacity="0.66"
                    strokeWidth="3"
                  >
                    <path d="M95 211 C197 203 226 263 323 240 S459 224 649 245" />
                    <path d="M335 62 C342 165 398 202 379 286 S353 384 425 457" />
                    <path d="M128 390 C204 358 263 359 323 240" />
                  </g>
                )}

                {layers.rivers && (
                  <g
                    fill="none"
                    stroke="#41c9d4"
                    strokeLinecap="round"
                    strokeOpacity="0.72"
                    strokeWidth="5"
                  >
                    <path d="M623 72 C572 132 600 184 541 222 S475 308 504 363 472 423 442 462" />
                    <path d="M92 271 C159 253 190 288 228 274" strokeWidth="3" />
                  </g>
                )}

                {layers.infrastructure && (
                  <g
                    fill="#0b2333"
                    stroke="#d8f6ff"
                    strokeOpacity="0.75"
                    strokeWidth="2"
                  >
                    <rect height="20" rx="4" width="20" x="260" y="157" />
                    <rect height="20" rx="4" width="20" x="572" y="378" />
                    <rect height="20" rx="4" width="20" x="155" y="183" />
                  </g>
                )}

                {layers.sensors && (
                  <g aria-label="Illustrative sensor markers, not real locations">
                    {illustrativeMarkerPositions.map(
                      ({ id, viewBoxX, viewBoxY }) => (
                        <g key={id}>
                          <circle
                            cx={viewBoxX}
                            cy={viewBoxY}
                            fill="#062335"
                            r="13"
                            stroke="#67e8f9"
                            strokeWidth="2"
                          />
                          <circle
                            cx={viewBoxX}
                            cy={viewBoxY}
                            fill="#67e8f9"
                            r="4"
                          />
                        </g>
                      ),
                    )}
                  </g>
                )}
              </svg>
            </div>

            <div className="absolute left-3 top-3 max-w-[calc(100%-24px)] rounded-lg border border-amber-200/20 bg-[#071527]/90 px-3 py-2 text-[11px] leading-relaxed text-amber-100/90 shadow-lg sm:left-4 sm:top-4 sm:max-w-sm">
              Illustrative placeholder only. Markers and selected location do
              not represent real monitoring locations. No live GIS coordinates
              or risk data are loaded.
            </div>

            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
              <span className="rounded-md border border-cyan-200/30 bg-[#071527]/90 px-2.5 py-1 text-xs font-semibold text-white shadow-[0_0_12px_#22d3ee22]">
                {location}
              </span>
              <span className="mt-1 text-[10px] text-slate-400">
                selected area label · no coordinates
              </span>
            </div>

            <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 sm:bottom-4 sm:left-4">
              <span className="rounded-md border border-cyan-300/15 bg-[#071527]/85 px-2.5 py-1.5 text-[11px] text-cyan-100/80">
                Map visuals are illustrative
              </span>
              {layers.sensors && (
                <span className="flex items-center gap-1.5 rounded-md border border-cyan-300/15 bg-[#071527]/85 px-2.5 py-1.5 text-[11px] text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-cyan-300" />
                  Illustrative sensor marker
                </span>
              )}
            </div>
          </div>
        </section>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-5 shadow-[0_0_24px_#00d9ff0b]">
            <div className="mb-4 flex items-center gap-2">
              <Layers3 className="text-cyan-300" size={18} />
              <h2 className="font-semibold text-white">Map Layers</h2>
            </div>
            <div className="space-y-1">
              {layerOptions.map(({ key, label }) => (
                <div
                  className="flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 transition hover:bg-cyan-400/5"
                  key={key}
                >
                  <span className="text-sm text-slate-300">{label}</span>
                  <button
                    aria-checked={layers[key]}
                    aria-label={`${label} layer`}
                    className={`relative h-5 w-9 rounded-full border transition ${
                      layers[key]
                        ? "border-cyan-300/60 bg-cyan-500/35"
                        : "border-slate-600 bg-slate-800"
                    }`}
                    onClick={() => toggleLayer(key)}
                    role="switch"
                    type="button"
                  >
                    <span
                      className={`absolute top-0.5 h-3.5 w-3.5 rounded-full transition-all ${
                        layers[key]
                          ? "left-[18px] bg-cyan-200 shadow-[0_0_8px_#22d3ee]"
                          : "left-0.5 bg-slate-400"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-5 shadow-[0_0_24px_#00d9ff0b]">
            <h2 className="font-semibold text-white">Risk Zones Legend</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {riskLegend.map(({ label, color }) => (
                <div className="flex items-center gap-2.5" key={label}>
                  <span className={`h-3 w-3 rounded-sm ${color}`} />
                  <span className="text-sm text-slate-300">{label}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 border-t border-white/5 pt-3 text-xs leading-relaxed text-slate-500">
              Legend colors are examples only and do not indicate actual risk.
            </p>
          </section>

          <section className="rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.03] p-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Building2 className="text-cyan-300" size={17} />
              Illustrative infrastructure markers
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              GIS layers will display verified locations after backend
              integration.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
