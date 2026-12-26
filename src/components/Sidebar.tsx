
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Radio,
  BrainCircuit,
  Map,
  GitBranch,
  Building2,
  Bell,
  FileBarChart,
  ShieldCheck,
  Settings,
  Mountain,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Live Monitoring", path: "/live-monitoring", icon: Radio },
  { name: "AI Risk Prediction", path: "/risk-prediction", icon: BrainCircuit },
  { name: "GIS Risk Map", path: "/gis-map", icon: Map },
  { name: "Cascading Analysis", path: "/cascading-analysis", icon: GitBranch },
  { name: "Impact Assessment", path: "/impact-assessment", icon: Building2 },
  { name: "Alerts & Notifications", path: "/alerts", icon: Bell },
  { name: "Reports & History", path: "/reports", icon: FileBarChart },
  { name: "Safety Guidelines", path: "/safety-guidelines", icon: ShieldCheck },
  { name: "Profile & Settings", path: "/profile", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[225px] flex-col border-r border-cyan-400/40 bg-[#031329] text-white">
      
      {/* Logo */}
      <div className="flex h-[180px] flex-col items-center justify-center border-b border-cyan-400/20">
        <Mountain size={58} className="mb-2 text-cyan-400" />
        <h1 className="text-2xl font-bold tracking-wide">
          RiskCast <span className="text-cyan-400">AI</span>
        </h1>
        <p className="mt-1 text-xs text-cyan-100">
          Smarter Alerts. Safer Tomorrow.
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-5">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "border border-cyan-300 bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_#00d9ff66]"
                    : "text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-300"
                }`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-cyan-400/20 px-4 py-4 text-center">
        <p className="text-sm font-semibold text-cyan-300">
          RiskCast AI
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Disaster Monitoring System
        </p>
      </div>
    </aside>
  );
}
