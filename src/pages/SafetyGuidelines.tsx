import {
  Activity,
  Check,
  Info,
  Mountain,
  ShieldCheck,
  TriangleAlert,
  Waves,
} from "lucide-react";

const guidanceSections = [
  {
    title: "Before",
    subtitle: "Preparation",
    icon: ShieldCheck,
    accent: "text-cyan-300",
    border: "border-cyan-400/45",
    glow: "shadow-[0_0_18px_#22d3ee12]",
    hazards: [
      {
        label: "Flood",
        icon: Waves,
        tips: [
          "Know your area's flood risk.",
          "Keep an emergency kit ready.",
          "Follow official weather alerts.",
        ],
      },
      {
        label: "Landslide",
        icon: Mountain,
        tips: [
          "Know your area's landslide risk.",
          "Keep an emergency kit ready.",
          "Follow official weather alerts.",
        ],
      },
    ],
  },
  {
    title: "During",
    subtitle: "Stay Safe",
    icon: TriangleAlert,
    accent: "text-amber-300",
    border: "border-amber-400/45",
    glow: "shadow-[0_0_18px_#fbbf2412]",
    hazards: [
      {
        label: "Flood",
        icon: Waves,
        tips: [
          "Move to a safe location.",
          "Do not cross flooded roads.",
        ],
      },
      {
        label: "Landslide",
        icon: Mountain,
        tips: [
          "Move to a safe location.",
          "Avoid risky and landslide-prone areas.",
        ],
      },
    ],
  },
  {
    title: "After",
    subtitle: "Recovery",
    icon: Activity,
    accent: "text-violet-300",
    border: "border-violet-400/45",
    glow: "shadow-[0_0_18px_#a78bfa12]",
    hazards: [
      {
        label: "Flood",
        icon: Waves,
        tips: [
          "Check for official updates.",
          "Report any damage.",
        ],
      },
      {
        label: "Landslide",
        icon: Mountain,
        tips: [
          "Check for official updates.",
          "Report any damage.",
          "Stay away from unstable slopes.",
        ],
      },
    ],
  },
];

export default function SafetyGuidelines() {
  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      <div className="flex items-start gap-2.5 rounded-xl border border-cyan-400/15 bg-cyan-400/[0.04] px-4 py-3 text-xs leading-relaxed text-slate-400">
        <Info className="mt-0.5 shrink-0 text-cyan-300" size={16} />
        <p>
          General preparedness information only—not official emergency
          instructions. Follow local authorities and emergency services for
          current guidance.
        </p>
      </div>

      <section
        aria-label="Flood and landslide safety guidelines"
        className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-3"
      >
        {guidanceSections.map(
          ({ title, subtitle, icon: Icon, accent, border, glow, hazards }) => (
            <article
              className={`rounded-2xl border ${border} bg-[#0a192d] p-5 ${glow} sm:p-6`}
              key={title}
            >
              <header className="flex flex-col items-center border-b border-white/5 pb-4 text-center">
                <span className="rounded-2xl border border-white/5 bg-[#071527] p-3">
                  <Icon className={accent} size={27} strokeWidth={1.8} />
                </span>
                <h2 className="mt-3 text-lg font-semibold text-white">
                  {title}
                </h2>
                <p className={`text-sm ${accent}`}>({subtitle})</p>
              </header>

              <div className="mt-4 space-y-4">
                {hazards.map(({ label, icon: HazardIcon, tips }) => (
                  <section key={label}>
                    <h3 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      <HazardIcon className={accent} size={15} />
                      {label}
                    </h3>
                    <ul className="space-y-2.5">
                      {tips.map((tip) => (
                        <li
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                          key={tip}
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-cyan-300"
                            size={16}
                          />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </article>
          ),
        )}
      </section>
    </div>
  );
}
