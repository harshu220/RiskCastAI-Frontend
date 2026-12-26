import {
  ArrowRight,
  Building2,
  CloudRain,
  GitBranch,
  House,
  Leaf,
  Mountain,
  Route,
  TriangleAlert,
  Users,
  Waves,
} from "lucide-react";

const cascadeSteps = [
  {
    title: "Heavy Rainfall",
    description: "Potential trigger",
    icon: CloudRain,
    accent: "text-cyan-300",
    border: "border-cyan-400/50",
    glow: "shadow-[0_0_16px_#22d3ee14]",
  },
  {
    title: "Landslide Risk",
    description: "Possible slope impact",
    icon: Mountain,
    accent: "text-orange-300",
    border: "border-orange-400/50",
    glow: "shadow-[0_0_16px_#fb923c14]",
  },
  {
    title: "Road Blockage",
    description: "Potential route disruption",
    icon: TriangleAlert,
    accent: "text-amber-300",
    border: "border-amber-400/50",
    glow: "shadow-[0_0_16px_#fbbf2414]",
  },
  {
    title: "River Obstruction",
    description: "Possible flow restriction",
    icon: Waves,
    accent: "text-teal-300",
    border: "border-teal-400/50",
    glow: "shadow-[0_0_16px_#2dd4bf14]",
  },
  {
    title: "Secondary Flood",
    description: "Potential downstream impact",
    icon: House,
    accent: "text-cyan-200",
    border: "border-cyan-300/50",
    glow: "shadow-[0_0_16px_#67e8f914]",
  },
];

const impactCategories = [
  { title: "Possible cascading effects", icon: GitBranch },
  { title: "Environmental impact", icon: Leaf },
  { title: "Infrastructure impact", icon: Building2 },
  { title: "Transportation impact", icon: Route },
  { title: "Community impact", icon: Users },
];

export default function CascadingAnalysis() {
  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-400">
          Explore how one hazard may lead to further impacts.
        </p>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/5 px-3 py-1.5 text-xs text-amber-100/90">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
          Illustrative example · awaiting backend analysis
        </span>
      </div>

      <section
        aria-label="Illustrative cascading event sequence"
        className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-4 shadow-[0_0_24px_#00d9ff0b] sm:p-5"
      >
        <div className="mb-4 flex items-center gap-2">
          <GitBranch className="text-cyan-300" size={19} />
          <h2 className="font-semibold text-white">Cascading Event Flow</h2>
        </div>
        <div className="overflow-x-auto pb-2">
          <div className="flex min-w-[850px] items-stretch gap-2 xl:min-w-0">
            {cascadeSteps.map(({ title, description, icon: Icon, accent, border, glow }, index) => (
              <div className="flex min-w-0 flex-1 items-center gap-2" key={title}>
                <article
                  className={`flex min-h-[190px] min-w-[145px] flex-1 flex-col items-center rounded-xl border ${border} bg-[#0b1c31] px-3 py-4 text-center ${glow}`}
                >
                  <Icon className={accent} size={34} strokeWidth={1.8} />
                  <h3 className="mt-3 min-h-10 text-sm font-semibold leading-5 text-white">
                    {title}
                  </h3>
                  <span className="mt-2 rounded-full border border-slate-600/70 bg-slate-800/50 px-2.5 py-1 text-[10px] font-medium text-slate-400">
                    Waiting for data
                  </span>
                  <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                    {description}
                  </p>
                </article>
                {index < cascadeSteps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="shrink-0 text-cyan-300/80"
                    size={20}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          This sequence is an illustrative scenario only; no event or impact is
          currently detected.
        </p>
      </section>

      <section className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-4 shadow-[0_0_24px_#00d9ff0b] sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-white">Analysis Summary</h2>
            <p className="mt-1 text-xs text-slate-500">
              Impact assessment will populate when backend analysis is
              connected.
            </p>
          </div>
          <span className="rounded-lg border border-cyan-400/15 bg-cyan-400/5 px-3 py-1.5 text-xs text-cyan-200">
            Waiting for backend data
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {impactCategories.map(({ title, icon: Icon }) => (
            <article
              className="rounded-xl border border-slate-700/70 bg-[#071527] p-4"
              key={title}
            >
              <div className="flex items-start gap-2.5">
                <Icon className="mt-0.5 shrink-0 text-cyan-300" size={17} />
                <h3 className="text-sm font-medium leading-5 text-slate-200">
                  {title}
                </h3>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Waiting for backend data
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
