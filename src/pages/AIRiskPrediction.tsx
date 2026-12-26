import { useState } from "react";
import {
  AlertCircle,
  CloudRain,
  Mountain,
  Sprout,
  Waves,
} from "lucide-react";
import type { RiskType } from "../services/riskPredictionService";

const riskTypes: { id: RiskType; label: string }[] = [
  { id: "landslide", label: "Landslide Risk" },
  { id: "flood", label: "Flood Risk" },
];

const factors = [
  { name: "Rainfall", icon: CloudRain },
  { name: "Soil Moisture", icon: Sprout },
  { name: "Slope Angle", icon: Mountain },
  { name: "Soil Type", icon: Waves },
];

export default function AIRiskPrediction() {
  const [riskType, setRiskType] = useState<RiskType>("landslide");

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      <section
        aria-label="Select risk type"
        className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-4 shadow-[0_0_24px_#00d9ff0b] sm:p-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-white">Risk Type</h2>
            <p className="mt-1 text-xs text-slate-500">
              Choose a risk category to view its prediction status.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Risk type">
            {riskTypes.map(({ id, label }) => (
              <button
                aria-pressed={riskType === id}
                className={`min-w-32 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                  riskType === id
                    ? "border-cyan-300 bg-cyan-400/15 text-cyan-100 shadow-[0_0_14px_#00d9ff25]"
                    : "border-slate-700 bg-[#0b1b30] text-slate-400 hover:border-cyan-400/50 hover:text-cyan-200"
                }`}
                key={id}
                onClick={() => setRiskType(id)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <article className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-5 shadow-[0_0_24px_#00d9ff0b] sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold text-white">AI Risk Score</h2>
              <p className="mt-1 text-xs text-slate-500">
                {riskTypes.find((item) => item.id === riskType)?.label}
              </p>
            </div>
            <span className="rounded-full border border-amber-300/20 bg-amber-300/5 px-3 py-1 text-xs text-amber-200">
              Waiting for sensor data
            </span>
          </div>

          <div className="relative mx-auto mt-5 flex h-[190px] max-w-[320px] items-end justify-center overflow-hidden">
            <svg
              aria-hidden="true"
              className="absolute inset-x-0 top-0 mx-auto h-[190px] w-full"
              fill="none"
              viewBox="0 0 320 190"
            >
              <path
                d="M 42 166 A 118 118 0 0 1 278 166"
                pathLength="100"
                stroke="#23384e"
                strokeLinecap="round"
                strokeWidth="18"
              />
            </svg>
            <div className="relative z-10 mb-7 text-center">
              <p className="text-5xl font-bold tracking-tight text-white">-- %</p>
              <p className="mt-2 text-sm text-slate-400">
                Waiting for sensor data
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-cyan-400/10 bg-cyan-400/5 px-4 py-3 text-center text-sm text-slate-300">
            <AlertCircle className="shrink-0 text-cyan-300" size={17} />
            Risk level unavailable until real sensor data is received.
          </div>
        </article>

        <article className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-5 shadow-[0_0_24px_#00d9ff0b] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">Key Factors (SHAP)</h2>
              <p className="mt-1 text-xs text-slate-500">
                Contribution values from the prediction model
              </p>
            </div>
            <span className="rounded-lg border border-cyan-400/15 bg-cyan-400/5 px-2.5 py-1 text-[11px] text-cyan-200">
              SHAP
            </span>
          </div>
          <div className="mt-5 divide-y divide-white/5">
            {factors.map(({ name, icon: Icon }) => (
              <div
                className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                key={name}
              >
                <span className="flex items-center gap-3 text-sm text-slate-300">
                  <Icon className="text-cyan-300" size={18} />
                  {name}
                </span>
                <span className="min-w-12 text-right font-medium text-slate-500">
                  --
                </span>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-xl border border-slate-700/70 bg-[#071527] px-3 py-2.5 text-xs text-slate-500">
            Factor contributions will appear after prediction data is available.
          </p>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-5 sm:p-6">
          <h2 className="font-semibold text-white">Risk Analysis Summary</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            AI risk analysis will be available after real sensor data and
            backend integration.
          </p>
        </article>
        <article className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-5 sm:p-6">
          <h2 className="font-semibold text-white">Prediction Status</h2>
          <p className="mt-3 flex items-center gap-2 text-sm text-slate-400">
            <span className="h-2 w-2 rounded-full bg-amber-300" />
            Waiting for sensor data
          </p>
        </article>
      </section>
    </div>
  );
}
