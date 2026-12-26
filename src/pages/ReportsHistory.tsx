import { useMemo, useState } from "react";
import {
  Activity,
  CalendarDays,
  Download,
  FileText,
  Search,
} from "lucide-react";
import type {
  PredictionHistoryRecord,
  ReportRecord,
  SensorHistoryRecord,
} from "../services/reportsHistoryService";

type ReportsTab = "reports" | "predictions" | "sensors";

interface ReportsHistoryProps {
  reports?: ReportRecord[];
  predictions?: PredictionHistoryRecord[];
  sensorHistory?: SensorHistoryRecord[];
  loading?: boolean;
  error?: string | null;
}

const tabs: { id: ReportsTab; label: string }[] = [
  { id: "reports", label: "Reports" },
  { id: "predictions", label: "Prediction History" },
  { id: "sensors", label: "Sensor History" },
];

const reportCategories: { name: string; category: ReportRecord["category"] }[] = [
  { name: "Risk Summary Report", category: "risk-summary" },
  { name: "Landslide Analysis Report", category: "landslide-analysis" },
  { name: "Flood Risk Assessment", category: "flood-assessment" },
  { name: "Sensor History Report", category: "sensor-history" },
];

function isWithinDateRange(
  timestamp: string | null,
  startDate: string,
  endDate: string,
): boolean {
  if (!startDate && !endDate) {
    return true;
  }
  if (!timestamp) {
    return false;
  }

  const parsedDate = new Date(timestamp);
  if (Number.isNaN(parsedDate.getTime())) {
    return false;
  }
  const date = parsedDate.toISOString().slice(0, 10);
  return (!startDate || date >= startDate) && (!endDate || date <= endDate);
}

function formatDateTime(timestamp: string | null): string {
  if (!timestamp) {
    return "--";
  }
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime())
    ? timestamp
    : date.toLocaleString("en-IN");
}

function formatReading(value: number | null, unit: string): string {
  return value === null || !Number.isFinite(value)
    ? "--"
    : `${value} ${unit}`;
}

function hasReportData(report: ReportRecord): boolean {
  return Boolean(
    report.data &&
      Object.entries(report.data).some(
        ([key, value]) => key.trim() !== "" && value !== null && value !== "",
      ),
  );
}

function safeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "riskcast-report";
}

async function downloadReport(report: ReportRecord): Promise<void> {
  if (!hasReportData(report) || !report.data) {
    return;
  }

  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF();
  const left = 14;
  const pageBottom = pdf.internal.pageSize.getHeight() - 16;
  let y = 20;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(17);
  pdf.text(report.name, left, y);
  y += 10;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.text(`Date: ${formatDateTime(report.createdAt)}`, left, y);
  y += 10;

  for (const [label, value] of Object.entries(report.data)) {
    const text = `${label}: ${value === null ? "--" : String(value)}`;
    const lines = pdf.splitTextToSize(text, 180);
    const lineHeight = 6;

    if (y + lines.length * lineHeight > pageBottom) {
      pdf.addPage();
      y = 20;
    }

    pdf.text(lines, left, y);
    y += lines.length * lineHeight + 2;
  }

  pdf.save(`${safeFilename(report.name)}.pdf`);
}

function EmptyTableRow({
  columns,
  message,
}: {
  columns: number;
  message: string;
}) {
  return (
    <tr>
      <td className="px-4 py-10 text-center text-sm text-slate-400" colSpan={columns}>
        <Activity className="mx-auto mb-2 text-cyan-300/70" size={22} />
        {message}
      </td>
    </tr>
  );
}

export default function ReportsHistory({
  reports = [],
  predictions = [],
  sensorHistory = [],
  loading = false,
  error = null,
}: ReportsHistoryProps) {
  const [activeTab, setActiveTab] = useState<ReportsTab>("reports");
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [exportingReportId, setExportingReportId] = useState<string | null>(
    null,
  );
  const [exportError, setExportError] = useState<string | null>(null);

  const handleDownload = async (report: ReportRecord) => {
    setExportingReportId(report.id);
    setExportError(null);
    try {
      await downloadReport(report);
    } catch (caughtError) {
      setExportError(
        caughtError instanceof Error
          ? caughtError.message
          : "The PDF could not be generated.",
      );
    } finally {
      setExportingReportId(null);
    }
  };

  const filteredReports = useMemo(() => {
    const query = search.trim().toLowerCase();
    return reports.filter(
      (report) =>
        (!query || report.name.toLowerCase().includes(query)) &&
        isWithinDateRange(report.createdAt, startDate, endDate),
    );
  }, [endDate, reports, search, startDate]);

  const filteredPredictions = useMemo(
    () =>
      predictions.filter((prediction) =>
        isWithinDateRange(prediction.timestamp, startDate, endDate),
      ),
    [endDate, predictions, startDate],
  );

  const filteredSensorHistory = useMemo(
    () =>
      sensorHistory.filter((reading) =>
        isWithinDateRange(reading.timestamp, startDate, endDate),
      ),
    [endDate, sensorHistory, startDate],
  );

  const waitingMessage = loading
    ? "Loading history..."
    : error
      ? `History data unavailable: ${error}`
      : "Waiting for backend data";

  const filteredEmptyMessage =
    startDate || endDate
      ? "No records are available for the selected date range."
      : waitingMessage;

  const noReportMatches =
    (search.trim() || startDate || endDate) && reports.length > 0;
  const showReportCategories =
    !loading && !error && reports.length === 0 && !startDate && !endDate;
  const visibleCategories = reportCategories.filter(({ name }) =>
    name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      <section className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-3 shadow-[0_0_24px_#00d9ff0b] sm:p-4">
        <div
          aria-label="Reports and history sections"
          className="grid grid-cols-3 gap-2"
          role="tablist"
        >
          {tabs.map(({ id, label }) => (
            <button
              aria-selected={activeTab === id}
              className={`rounded-lg border px-2 py-2.5 text-xs font-medium transition sm:px-4 sm:text-sm ${
                activeTab === id
                  ? "border-cyan-300 bg-cyan-400/15 text-cyan-100 shadow-[0_0_12px_#00d9ff20]"
                  : "border-slate-700 bg-[#0b1b30] text-slate-400 hover:border-cyan-400/50 hover:text-cyan-200"
              }`}
              key={id}
              onClick={() => setActiveTab(id)}
              role="tab"
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-4 shadow-[0_0_24px_#00d9ff0b] sm:p-5">
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {activeTab === "reports" && (
              <label className="relative block w-full sm:w-64">
                <Search
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  size={16}
                />
                <input
                  aria-label="Search reports"
                  className="w-full rounded-lg border border-slate-700 bg-[#071527] py-2 pl-9 pr-3 text-sm text-slate-200 outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search reports"
                  type="search"
                  value={search}
                />
              </label>
            )}
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <CalendarDays className="shrink-0 text-cyan-300" size={16} />
              <label className="sr-only" htmlFor="history-start-date">
                From date
              </label>
              <input
                className="min-w-0 rounded-lg border border-slate-700 bg-[#071527] px-2 py-2 text-slate-200 outline-none focus:border-cyan-400/60"
                id="history-start-date"
                onChange={(event) => setStartDate(event.target.value)}
                type="date"
                value={startDate}
              />
              <span>to</span>
              <label className="sr-only" htmlFor="history-end-date">
                To date
              </label>
              <input
                className="min-w-0 rounded-lg border border-slate-700 bg-[#071527] px-2 py-2 text-slate-200 outline-none focus:border-cyan-400/60"
                id="history-end-date"
                onChange={(event) => setEndDate(event.target.value)}
                type="date"
                value={endDate}
              />
            </div>
          </div>
          {activeTab === "reports" && (
            <p className="text-xs text-slate-500">
              PDF downloads are enabled only for reports with data.
            </p>
          )}
        </div>

        <div className="overflow-x-auto rounded-xl border border-cyan-400/15">
          {activeTab === "reports" && (
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-[#0d2138] text-xs uppercase tracking-wide text-cyan-100/80">
                <tr>
                  <th className="px-4 py-3 font-medium">Report Name</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyan-400/10">
                {loading || error ? (
                  <EmptyTableRow columns={3} message={waitingMessage} />
                ) : reports.length > 0 ? (
                  filteredReports.length > 0 ? (
                    filteredReports.map((report) => {
                      const canDownload = hasReportData(report);
                      return (
                        <tr
                          className="bg-[#08182a] text-slate-200 transition hover:bg-cyan-400/[0.04]"
                          key={report.id}
                        >
                          <td className="px-4 py-3.5">{report.name}</td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-slate-400">
                            {formatDateTime(report.createdAt)}
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            <button
                              aria-label={`Download ${report.name} as PDF`}
                              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                                canDownload &&
                                exportingReportId !== report.id
                                  ? "border-rose-400/30 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25"
                                  : "cursor-not-allowed border-slate-700 bg-slate-800/60 text-slate-500"
                              }`}
                              disabled={
                                !canDownload || exportingReportId === report.id
                              }
                              onClick={() => void handleDownload(report)}
                              title={
                                canDownload
                                  ? "Download report PDF"
                                  : "PDF unavailable until valid report data is provided"
                              }
                              aria-busy={exportingReportId === report.id}
                              type="button"
                            >
                              <Download size={13} />
                              PDF
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <EmptyTableRow
                      columns={3}
                      message={
                        noReportMatches
                          ? "No reports match your search or date filters."
                          : filteredEmptyMessage
                      }
                    />
                  )
                ) : showReportCategories && visibleCategories.length > 0 ? (
                  visibleCategories.map((category) => (
                    <tr
                      className="bg-[#08182a] text-slate-300"
                      key={category.category}
                    >
                      <td className="px-4 py-3.5">
                        <span>{category.name}</span>
                        <span className="ml-2 text-[10px] text-slate-600">
                          Category · not generated
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-slate-500">
                        --
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          aria-label={`${category.name} PDF unavailable`}
                          className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-semibold text-slate-500"
                          disabled
                          type="button"
                        >
                          <Download size={13} />
                          PDF
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTableRow
                    columns={3}
                    message={
                      search.trim()
                        ? "No report categories match your search."
                        : filteredEmptyMessage
                    }
                  />
                )}
              </tbody>
            </table>
          )}

          {activeTab === "predictions" && (
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead className="bg-[#0d2138] text-xs uppercase tracking-wide text-cyan-100/80">
                <tr>
                  <th className="px-4 py-3 font-medium">Prediction Type</th>
                  <th className="px-4 py-3 font-medium">Risk Level</th>
                  <th className="px-4 py-3 font-medium">Location</th>
                  <th className="px-4 py-3 font-medium">Date and Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyan-400/10">
                {loading || error ? (
                  <EmptyTableRow columns={4} message={waitingMessage} />
                ) : filteredPredictions.length > 0 ? (
                  filteredPredictions.map((prediction) => (
                    <tr className="bg-[#08182a] text-slate-300" key={prediction.id}>
                      <td className="px-4 py-3.5 capitalize">
                        {prediction.predictionType} Risk
                      </td>
                      <td className="px-4 py-3.5">
                        {prediction.riskLevel ?? "--"}
                      </td>
                      <td className="px-4 py-3.5">
                        {prediction.location ?? "--"}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-slate-400">
                        {formatDateTime(prediction.timestamp)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTableRow columns={4} message={filteredEmptyMessage} />
                )}
              </tbody>
            </table>
          )}

          {activeTab === "sensors" && (
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="bg-[#0d2138] text-xs uppercase tracking-wide text-cyan-100/80">
                <tr>
                  <th className="px-4 py-3 font-medium">Rainfall</th>
                  <th className="px-4 py-3 font-medium">Soil Moisture</th>
                  <th className="px-4 py-3 font-medium">Ground Tilt</th>
                  <th className="px-4 py-3 font-medium">Water Level</th>
                  <th className="px-4 py-3 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyan-400/10">
                {loading || error ? (
                  <EmptyTableRow columns={5} message={waitingMessage} />
                ) : filteredSensorHistory.length > 0 ? (
                  filteredSensorHistory.map((reading) => (
                    <tr className="bg-[#08182a] text-slate-300" key={reading.id}>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        {formatReading(reading.rainfall, "mm")}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        {formatReading(reading.soilMoisture, "%")}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        {formatReading(reading.groundTilt, "°")}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        {formatReading(reading.waterLevel, "cm")}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-slate-400">
                        {formatDateTime(reading.timestamp)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTableRow columns={5} message={filteredEmptyMessage} />
                )}
              </tbody>
            </table>
          )}
        </div>

        {exportError && (
          <p className="mt-3 text-sm text-rose-300" role="alert">
            PDF export failed: {exportError}
          </p>
        )}

        {activeTab === "reports" && reports.length === 0 && !loading && !error && (
          <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <FileText size={14} className="text-cyan-300/70" />
            Report names above are categories only; no reports have been
            generated. Waiting for backend data.
          </p>
        )}
      </section>
    </div>
  );
}
