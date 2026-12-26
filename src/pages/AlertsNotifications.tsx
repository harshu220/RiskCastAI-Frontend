import { useMemo, useState } from "react";
import {
  Bell,
  BellRing,
  Clock3,
  CloudRain,
  Droplets,
  MapPin,
  Mountain,
} from "lucide-react";
import type {
  AlertCategory,
  AlertNotification,
  AlertSeverity,
} from "../services/alertsService";

type AlertFilter = "all" | AlertCategory;

const filters: { id: AlertFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "landslide", label: "Landslide" },
  { id: "flood", label: "Flood" },
  { id: "weather", label: "Weather" },
];

const severityStyles: Record<AlertSeverity, string> = {
  low: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  moderate: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  high: "border-orange-400/25 bg-orange-400/10 text-orange-200",
  critical: "border-rose-400/25 bg-rose-400/10 text-rose-200",
};

interface AlertsNotificationsProps {
  alerts?: AlertNotification[];
}

function AlertIcon({ category }: { category: AlertCategory }) {
  if (category === "landslide") {
    return <Mountain size={21} />;
  }
  if (category === "flood") {
    return <Droplets size={21} />;
  }
  return <CloudRain size={21} />;
}

export default function AlertsNotifications({
  alerts = [],
}: AlertsNotificationsProps) {
  const [activeFilter, setActiveFilter] = useState<AlertFilter>("all");

  const filteredAlerts = useMemo(
    () =>
      activeFilter === "all"
        ? alerts
        : alerts.filter((alert) => alert.category === activeFilter),
    [activeFilter, alerts],
  );

  return (
    <div className="mx-auto w-full max-w-[1300px] space-y-5">
      <section className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-4 shadow-[0_0_24px_#00d9ff0b] sm:p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-2.5 text-cyan-300">
              <BellRing size={20} />
            </span>
            <div>
              <h2 className="font-semibold text-white">Alert Feed</h2>
              <p className="mt-1 text-xs text-slate-500">
                Verified alerts from the monitoring system
              </p>
            </div>
          </div>
          <div
            aria-label="Filter alerts by category"
            className="grid grid-cols-4 gap-2"
            role="group"
          >
            {filters.map(({ id, label }) => (
              <button
                aria-pressed={activeFilter === id}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${
                  activeFilter === id
                    ? "border-cyan-300 bg-cyan-400/15 text-cyan-100 shadow-[0_0_12px_#00d9ff20]"
                    : "border-slate-700 bg-[#0b1b30] text-slate-400 hover:border-cyan-400/50 hover:text-cyan-200"
                }`}
                key={id}
                onClick={() => setActiveFilter(id)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Alerts" className="space-y-3">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <article
              className="rounded-2xl border border-cyan-400/20 bg-[#0a192d] p-4 shadow-[0_0_18px_#00d9ff08] transition hover:border-cyan-300/40 sm:p-5"
              key={alert.id}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="rounded-xl border border-cyan-400/15 bg-cyan-400/5 p-2.5 text-cyan-300">
                    <AlertIcon category={alert.category} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-white">{alert.title}</h3>
                      <span className="rounded-md border border-slate-700 bg-[#071527] px-2 py-0.5 text-[10px] capitalize text-slate-400">
                        {alert.category}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {alert.description || "Alert details unavailable."}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-cyan-400" />
                        {alert.location || "Location: --"}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock3 size={14} className="text-cyan-400" />
                        {alert.timestamp || "Timestamp: --"}
                      </span>
                    </div>
                  </div>
                </div>
                <span
                  className={`w-fit shrink-0 rounded-full border px-3 py-1 text-xs font-medium capitalize ${
                    alert.severity
                      ? severityStyles[alert.severity]
                      : "border-slate-700 bg-slate-800/50 text-slate-400"
                  }`}
                >
                  Severity: {alert.severity ?? "--"}
                </span>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-2xl border border-cyan-400/20 bg-[#0a192d] px-5 py-14 text-center shadow-[0_0_24px_#00d9ff0b] sm:py-20">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/5 text-cyan-300/80">
              <Bell size={27} />
            </span>
            <h2 className="mt-4 font-semibold text-slate-200">
              Waiting for backend alerts
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
              Verified landslide, flood, and weather alerts will appear here
              when provided by the backend.
            </p>
            <p className="mt-4 text-xs text-slate-600">
              Alert categories: Landslide Risk Alert · Flood Risk Alert ·
              Heavy Rainfall Warning
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
