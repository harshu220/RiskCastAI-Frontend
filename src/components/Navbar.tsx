
import { MapPin, Bell, CalendarDays, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface NavbarProps {
  title: string;
  subtitle?: string;
  location?: string;
  locations?: readonly string[];
  onLocationChange?: (location: string) => void;
  showTime?: boolean;
}

export default function Navbar({
  title,
  subtitle = "RiskCast AI | Disaster Monitoring System",
  location = "Kolhapur",
  locations,
  onLocationChange,
  showTime = false,
}: NavbarProps) {
  const navigate = useNavigate();
  const today = new Date();

  return (
    <header className="flex min-h-[72px] flex-wrap items-center justify-between gap-4 border-b border-cyan-400/30 bg-[#06182e] px-6 py-3 text-white">

      <div>
        <h1 className="text-xl font-bold text-cyan-300">
          {title}
        </h1>
        <p className="text-xs text-slate-400">
          {subtitle}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">

        {locations && onLocationChange ? (
          <label className="flex items-center gap-2 rounded-lg border border-cyan-400/30 px-3 py-2">
            <MapPin aria-hidden="true" size={17} className="text-cyan-400" />
            <span className="sr-only">Dashboard location</span>
            <select
              aria-label="Dashboard location"
              className="max-w-32 cursor-pointer bg-transparent text-sm text-white outline-none"
              onChange={(event) => onLocationChange(event.target.value)}
              value={location}
            >
              {locations.map((item) => (
                <option className="bg-[#06182e]" key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <div className="flex items-center gap-2 rounded-lg border border-cyan-400/30 px-3 py-2">
            <MapPin size={17} className="text-cyan-400" />
            <span className="text-sm">{location}</span>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm text-slate-300">
          <CalendarDays size={17} className="text-cyan-400" />
          <span>{today.toLocaleDateString("en-IN")}</span>
          {showTime && (
            <time className="whitespace-nowrap">
              {today.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </time>
          )}
        </div>

        <button
          type="button"
          aria-label="Notifications"
          onClick={() => navigate("/alerts")}
          className="relative cursor-pointer rounded-lg border border-cyan-400/30 p-2 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/10"
        >
          <Bell size={19} className="text-cyan-300" />
        </button>

        <button
          type="button"
          aria-label="User Profile"
          onClick={() => navigate("/profile")}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-transparent px-2 py-1 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/10"
        >
          <UserCircle size={30} className="text-cyan-300" />
          <span className="text-sm">User</span>
        </button>

      </div>
    </header>
  );
}
