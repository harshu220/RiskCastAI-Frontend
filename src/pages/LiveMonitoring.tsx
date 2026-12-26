import { useState } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  CloudRain,
  Mountain,
  Radio,
  Triangle,
  Waves,
} from "lucide-react";

type TimeRange = "Real-time" | "Last 6 Hours" | "Last 24 Hours";

const timeRanges: TimeRange[] = ["Real-time", "Last 6 Hours", "Last 24 Hours"];
const locations = ["Kolhapur", "Sangli", "Satara", "Pune"];

const sensors = [
  {
    name: "Rainfall",
    value: "0",
    unit: "mm",
    icon: CloudRain,
    accent: "text-cyan-300",
    glow: "from-cyan-400/15",
  },
  {
    name: "Soil Moisture",
    value: "0",
    unit: "%",
    icon: Mountain,
    accent: "text-blue-300",
    glow: "from-blue-400/15",
  },
  {
    name: "Ground Tilt",
    value: "0",
    unit: "°",
    icon: Triangle,
    accent: "text-violet-300",
    glow: "from-violet-400/15",
  },
  {
    name: "Water Level",
    value: "0",
    unit: "cm",
    icon: Waves,
    accent: "text-teal-300",
    glow: "from-teal-400/15",
  },
];

const sensorNames = [
  "Rainfall Sensor",
  "Soil Moisture Sensor",
  "Ground Tilt Sensor",
  "Water Level Sensor",
];

export default function LiveMonitoring() {
  const [timeRange, setTimeRange] = useState<TimeRange>("Real-time");
  const [location, setLocation] = useState("Kolhapur");

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-400">
            Live environmental sensor readings
          </p>
        </div>
        <label className="flex w-full items-center gap-2 rounded-xl border border-cyan-400/30 bg-[#0b1c32] px-3 py-2.5 text-sm text-slate-300 shadow-[0_0_16px_#00d9ff0a] sm:w-auto">
          <span className="text-cyan-300" aria-hidden="true">⌖</span>
          <span className="sr-only">Monitoring location</span>
          <select
            aria-label="Monitoring location"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            className="min-w-0 flex-1 cursor-pointer bg-transparent text-white outline-none sm:w-32"
          >
            {locations.map((item) => (
              <option className="bg-[#0b1c32]" key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <section
        aria-label="Current sensor readings"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {sensors.map(({ name, value, unit, icon: Icon, accent, glow }) => (
          <article
            key={name}
            className={`rounded-2xl border border-cyan-400/20 bg-gradient-to-br ${glow} to-[#0b1b31] p-5 shadow-[0_0_18px_#00d9ff0a] transition hover:border-cyan-300/50`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-400">{name}</p>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-white">
                  {value}
                  <span className="ml-1.5 text-base font-medium text-slate-400">
                    {unit}
                  </span>
                </p>
              </div>
              <div className={`rounded-xl border border-white/5 bg-[#07172a]/70 p-3 ${accent}`}>
                <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
              </div>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
              Waiting for sensor data
            </p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(290px,1fr)]">
        <article className="min-w-0 rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-4 shadow-[0_0_24px_#00d9ff0b] sm:p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-white">Sensor Readings</h2>
              <p className="mt-1 text-xs text-slate-500">
                Data history for {location}
              </p>
            </div>
            <div
              aria-label="Chart time range"
              className="flex flex-wrap gap-2"
              role="group"
            >
              {timeRanges.map((range) => (
                <button
                  aria-pressed={timeRange === range}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    timeRange === range
                      ? "border-cyan-300 bg-cyan-400/15 text-cyan-200 shadow-[0_0_12px_#00d9ff20]"
                      : "border-slate-700 bg-[#0b1b30] text-slate-400 hover:border-cyan-400/50 hover:text-cyan-200"
                  }`}
                  key={range}
                  onClick={() => setTimeRange(range)}
                  type="button"
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-b border-white/5 pb-3 text-xs text-slate-400">
            {[
              ["Rainfall", "bg-cyan-300"],
              ["Soil Moisture", "bg-yellow-300"],
              ["Ground Tilt", "bg-violet-400"],
              ["Water Level", "bg-rose-400"],
            ].map(([label, color]) => (
              <span className="flex items-center gap-2" key={label}>
                <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
                {label}
              </span>
            ))}
          </div>

          <div className="relative mt-3 h-[250px] min-w-0 sm:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={[]}
                margin={{ top: 12, right: 12, left: -12, bottom: 4 }}
              >
                <CartesianGrid stroke="#24364a" strokeDasharray="3 5" />
                <XAxis
                  dataKey="time"
                  tick={{ fill: "#8292a8", fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: "#34465b" }}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "#8292a8", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0b1b30",
                    border: "1px solid #22d3ee55",
                    borderRadius: 10,
                    color: "#e2e8f0",
                  }}
                />
                <Area dataKey="rainfall" stroke="#67e8f9" fill="#67e8f9" />
                <Area dataKey="soilMoisture" stroke="#fde047" fill="#fde047" />
                <Area dataKey="groundTilt" stroke="#c084fc" fill="#c084fc" />
                <Area dataKey="waterLevel" stroke="#fb7185" fill="#fb7185" />
              </ComposedChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="rounded-xl border border-cyan-300/15 bg-[#071527]/90 px-5 py-3 text-center shadow-[0_0_24px_#00d9ff0d]">
                <Activity className="mx-auto mb-2 text-cyan-300/70" size={20} />
                <p className="text-sm font-medium text-slate-300">
                  No sensor data available
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  The chart will appear when sensors are connected.
                </p>
              </div>
            </div>
          </div>
        </article>

        <div className="space-y-5">
          <article className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-5 shadow-[0_0_24px_#00d9ff0b]">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-white">Sensor Status</h2>
              <span className="flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/5 px-2.5 py-1 text-xs text-amber-200">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                Not Connected
              </span>
            </div>
            <div className="mt-4 divide-y divide-white/5">
              {sensorNames.map((name) => (
                <div
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  key={name}
                >
                  <span className="text-sm text-slate-300">{name}</span>
                  <span className="shrink-0 text-xs text-slate-500">
                    Not Connected
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4 text-xs">
              <span className="text-slate-500">Last Updated</span>
              <span className="text-slate-400">--</span>
            </div>
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-3 text-xs leading-relaxed text-slate-400">
              <Radio className="mt-0.5 shrink-0 text-cyan-300" size={15} />
              Waiting for sensor data
            </p>
          </article>

          <article className="rounded-2xl border border-cyan-400/20 bg-[#0a192d] p-5">
            <div className="flex items-center gap-2">
              <Activity className="text-cyan-300" size={18} />
              <h2 className="font-semibold text-white">Risk Information</h2>
            </div>
            <p className="mt-3 text-sm text-slate-400">
              Waiting for sensor data
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Risk estimates will be available after real sensor readings are received.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
