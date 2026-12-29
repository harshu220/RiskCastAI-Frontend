import { useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  Activity,
  Map,
  Bell,
  Settings,
  User,
  CloudRain,
  Mountain,
  Droplets,
  Wind,
  Search,
  Menu,
  ArrowUpRight,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import {
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import DashboardPage from "./pages/Dashboard";
import LandingPage from "./pages/LandingPage/LandingPage";
import LocationSelectionPage from "./pages/LocationSelection/LocationSelection";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegistrationPage from "./pages/RegistrationPage/RegistrationPage";
import {
  dashboardLocations,
  type DashboardLocation,
} from "./services/dashboardService";
import AIRiskPrediction from "./pages/AIRiskPrediction";
import AlertsNotifications from "./pages/AlertsNotifications";
import CascadingAnalysis from "./pages/CascadingAnalysis";
import GISRiskMap from "./pages/GISRiskMap";
import ImpactAssessment from "./pages/ImpactAssessment";
import LiveMonitoring from "./pages/LiveMonitoring";
import ProfileSettings from "./pages/ProfileSettings";
import ReportsHistory from "./pages/ReportsHistory";
import SafetyGuidelines from "./pages/SafetyGuidelines";

const sensorCards = [
  {
    title: "Rainfall",
    value: "-- mm",
    status: "Waiting for sensor",
    icon: CloudRain,
    color: "text-cyan-400",
  },
  {
    title: "Water Level",
    value: "-- m",
    status: "Waiting for sensor",
    icon: Droplets,
    color: "text-blue-400",
  },
  {
    title: "Soil Moisture",
    value: "-- %",
    status: "Waiting for sensor",
    icon: Mountain,
    color: "text-purple-400",
  },
  {
    title: "Ground Tilt",
    value: "-- °",
    status: "Waiting for sensor",
    icon: Wind,
    color: "text-orange-400",
  },
];

export function LegacyDashboard() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white flex">

      {/* SIDEBAR */}
      <aside className="hidden lg:flex w-64 bg-[#0D1729] border-r border-slate-800 flex-col p-5">

        <div className="flex items-center gap-3 mb-10">
          <div className="bg-cyan-500/15 p-2 rounded-xl">
            <ShieldAlert className="text-cyan-400" size={28} />
          </div>
          <h1 className="text-xl font-bold">
            RiskCast <span className="text-cyan-400">AI</span>
          </h1>
        </div>

        <p className="text-xs text-slate-500 mb-4">MAIN MENU</p>

        <nav className="space-y-2">
          <a href="/" className="flex items-center gap-3 p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
            <LayoutDashboard size={20} />
            Dashboard
          </a>

          <a href="/monitoring" className="flex items-center gap-3 p-3 rounded-xl text-slate-400 hover:bg-slate-800">
            <Activity size={20} />
            Live Monitoring
          </a>

          <a href="/predictions" className="flex items-center gap-3 p-3 rounded-xl text-slate-400 hover:bg-slate-800">
            <TrendingUp size={20} />
            Predictions
          </a>

          <a href="/map" className="flex items-center gap-3 p-3 rounded-xl text-slate-400 hover:bg-slate-800">
            <Map size={20} />
            Risk Map
          </a>

          <a href="/alerts" className="flex items-center gap-3 p-3 rounded-xl text-slate-400 hover:bg-slate-800">
            <Bell size={20} />
            Alerts
          </a>

          <a href="/profile" className="flex items-center gap-3 p-3 rounded-xl text-slate-400 hover:bg-slate-800">
            <User size={20} />
            Profile
          </a>

          <a href="/settings" className="flex items-center gap-3 p-3 rounded-xl text-slate-400 hover:bg-slate-800">
            <Settings size={20} />
            Settings
          </a>
        </nav>

        <div className="mt-auto border-t border-slate-800 pt-5">
          <p className="text-sm font-semibold">RiskCast AI</p>
          <p className="text-xs text-slate-500 mt-1">Environmental Monitoring</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* HEADER */}
        <header className="flex justify-between items-center mb-8">

          <div className="flex items-center gap-3">
            <button className="lg:hidden">
              <Menu size={24} />
            </button>

            <div>
              <h2 className="text-2xl font-bold">Dashboard</h2>
              <p className="text-sm text-slate-400 mt-1">
                Flood & Landslide Risk Monitoring
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="bg-[#111E33] p-3 rounded-xl">
              <Search size={19} />
            </button>

            <button className="bg-[#111E33] p-3 rounded-xl relative">
              <Bell size={19} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="hidden sm:block bg-[#111E33] px-4 py-3 rounded-xl text-sm">
              📍 Kolhapur, Maharashtra
            </div>
          </div>
        </header>

        {/* WELCOME */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold">
            Welcome to RiskCast AI 👋
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Monitor environmental conditions and stay informed about potential risks.
          </p>
        </section>

        {/* RISK CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          {sensorCards.map((sensor) => {
            const Icon = sensor.icon;

            return (
              <div
                key={sensor.title}
                className="bg-[#111E33] border border-slate-800 rounded-2xl p-5 hover:border-cyan-500/40 transition"
              >
                <div className="flex justify-between items-center">
                  <Icon className={sensor.color} size={27} />
                  <span className="text-xs text-slate-500">SENSOR</span>
                </div>

                <p className="text-slate-400 mt-5 text-sm">
                  {sensor.title}
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {sensor.value}
                </h3>

                <p className="text-xs text-slate-500 mt-2">
                  {sensor.status}
                </p>
              </div>
            );
          })}

        </section>

        {/* PREDICTION OVERVIEW */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">

          {/* FLOOD */}
          <div className="bg-[#111E33] border border-slate-800 rounded-2xl p-6">

            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Flood Risk</h3>
              <Droplets className="text-blue-400" size={25} />
            </div>

            <div className="mt-8 flex items-center gap-5">
              <div className="bg-blue-500/10 p-5 rounded-2xl">
                <ShieldAlert size={38} className="text-blue-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold">Awaiting Data</h2>
                <p className="text-sm text-slate-400 mt-2">
                  Flood prediction will appear after data integration.
                </p>
              </div>
            </div>

            <div className="mt-6 bg-slate-800 rounded-full h-2">
              <div className="bg-blue-500 h-2 w-0 rounded-full"></div>
            </div>

          </div>

          {/* LANDSLIDE */}
          <div className="bg-[#111E33] border border-slate-800 rounded-2xl p-6">

            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Landslide Risk</h3>
              <Mountain className="text-orange-400" size={25} />
            </div>

            <div className="mt-8 flex items-center gap-5">
              <div className="bg-orange-500/10 p-5 rounded-2xl">
                <ShieldAlert size={38} className="text-orange-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold">Awaiting Data</h2>
                <p className="text-sm text-slate-400 mt-2">
                  Landslide prediction will appear after data integration.
                </p>
              </div>
            </div>

            <div className="mt-6 bg-slate-800 rounded-full h-2">
              <div className="bg-orange-500 h-2 w-0 rounded-full"></div>
            </div>

          </div>
        </section>

        {/* BOTTOM SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* ALERTS */}
          <div className="bg-[#111E33] border border-slate-800 rounded-2xl p-6">

            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg">Recent Alerts</h3>
              <ArrowUpRight className="text-cyan-400" />
            </div>

            <div className="text-center py-8">
              <Bell size={35} className="mx-auto text-slate-500" />
              <p className="text-slate-400 mt-3">No alerts available</p>
              <p className="text-xs text-slate-500 mt-2">
                New alerts will appear here.
              </p>
            </div>

          </div>

          {/* LOCATION */}
          <div className="bg-[#111E33] border border-slate-800 rounded-2xl p-6">

            <h3 className="font-semibold text-lg mb-6">
              Monitoring Location
            </h3>

            <div className="bg-[#182943] rounded-xl p-8 text-center">
              <Map size={40} className="mx-auto text-cyan-400" />

              <h3 className="font-semibold mt-4">
                Kolhapur & Sangli
              </h3>

              <p className="text-sm text-slate-400 mt-2">
                Project monitoring regions
              </p>
            </div>

          </div>

        </section>

        <footer className="text-center text-xs text-slate-500 mt-10">
          © 2026 RiskCast AI | Predict • Alert • Stay Safe
        </footer>

      </main>
    </div>
  );
}

function DashboardLayout() {
  const locationState = useLocation().state;
  const initialLocation =
    typeof locationState === "object" &&
    locationState !== null &&
    "location" in locationState &&
    (locationState.location === "Kolhapur" ||
      locationState.location === "Sangli")
      ? locationState.location
      : "Kolhapur";
  const [location, setLocation] =
    useState<DashboardLocation>(initialLocation);

  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar
          title="System Dashboard"
          subtitle="Real-time Monitoring, AI Prediction & Geospatial Analysis"
          location={location}
          locations={dashboardLocations}
          onLocationChange={(nextLocation) => {
            if (
              nextLocation === "Kolhapur" ||
              nextLocation === "Sangli"
            ) {
              setLocation(nextLocation);
            }
          }}
          showTime
        />
        <div className="px-4 py-4 sm:px-6 lg:px-8">
          <DashboardPage location={location} />
        </div>
      </main>
    </div>
  );
}

function LiveMonitoringLayout() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar title="Live Sensor Monitoring" />
        <div className="px-4 py-5 sm:px-6 lg:px-8">
          <nav aria-label="Mobile navigation" className="mb-5 flex gap-2 md:hidden">
            <NavLink
              to="/dashboard"
              className="rounded-lg border border-cyan-400/30 px-3 py-2 text-sm text-slate-300"
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/live-monitoring"
              className="rounded-lg border border-cyan-300 bg-cyan-500/15 px-3 py-2 text-sm text-cyan-200"
            >
              Live Monitoring
            </NavLink>
          </nav>
          <LiveMonitoring />
        </div>
      </main>
    </div>
  );
}

function AIRiskPredictionLayout() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar title="AI Risk Prediction" />
        <div className="px-4 py-5 sm:px-6 lg:px-8">
          <AIRiskPrediction />
        </div>
      </main>
    </div>
  );
}

function GISRiskMapLayout() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar title="GIS Risk Map" />
        <div className="px-4 py-5 sm:px-6 lg:px-8">
          <GISRiskMap />
        </div>
      </main>
    </div>
  );
}

function CascadingAnalysisLayout() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar title="Cascading Analysis" />
        <div className="px-4 py-5 sm:px-6 lg:px-8">
          <CascadingAnalysis />
        </div>
      </main>
    </div>
  );
}

function ImpactAssessmentLayout() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar title="Impact Assessment" />
        <div className="px-4 py-5 sm:px-6 lg:px-8">
          <ImpactAssessment />
        </div>
      </main>
    </div>
  );
}

function AlertsNotificationsLayout() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar title="Alerts & Notifications" />
        <div className="px-4 py-5 sm:px-6 lg:px-8">
          <AlertsNotifications />
        </div>
      </main>
    </div>
  );
}

function ReportsHistoryLayout() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar title="Reports & History" />
        <div className="px-4 py-5 sm:px-6 lg:px-8">
          <ReportsHistory />
        </div>
      </main>
    </div>
  );
}

function SafetyGuidelinesLayout() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar title="Safety Guidelines" />
        <div className="px-4 py-5 sm:px-6 lg:px-8">
          <SafetyGuidelines />
        </div>
      </main>
    </div>
  );
}

function ProfileSettingsLayout() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar title="Profile & Settings" />
        <div className="px-4 py-5 sm:px-6 lg:px-8">
          <ProfileSettings />
        </div>
      </main>
    </div>
  );
}

function NotFoundLayout() {
  return (
    <div className="min-h-screen bg-[#080F1E] text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="min-h-screen min-w-0 md:ml-[225px]">
        <Navbar title="Page Not Found" />
        <div className="px-4 py-5 sm:px-6 lg:px-8">
          <p className="rounded-2xl border border-cyan-400/25 bg-[#0a192d] p-8 text-center text-slate-400">
            This page does not exist.
          </p>
        </div>
      </main>
    </div>
  );
}

function AuthPageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="login-page">
      <div className="login-brand">
        <div className="mountain-logo">
          <Mountain aria-hidden="true" />
        </div>
        <h2>
          RiskCast <span>AI</span>
        </h2>
      </div>
      <p className="auth-integration-note" role="status">
        Authentication is not connected. Continuing uses a frontend-only flow;
        credentials are not verified or saved.
      </p>
      {children}
    </div>
  );
}

function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route
        path="/"
        element={
          <LandingPage
            onLogin={() => navigate("/login")}
            onRegister={() => navigate("/register")}
          />
        }
      />
      <Route
        path="/login"
        element={
          <AuthPageLayout>
            <LoginPage
              onContinueToLocation={() => navigate("/location-selection")}
              onCreateAccount={() => navigate("/register")}
            />
          </AuthPageLayout>
        }
      />
      <Route
        path="/register"
        element={
          <AuthPageLayout>
            <RegistrationPage
              onBackToLogin={() => navigate("/login")}
              onContinueToLocation={() => navigate("/location-selection")}
            />
          </AuthPageLayout>
        }
      />
      <Route
        path="/location-selection"
        element={
          <AuthPageLayout>
            <LocationSelectionPage
              onBackToRegistration={() => navigate("/register")}
              onLocationSelected={(location) =>
                navigate("/dashboard", { state: { location } })
              }
            />
          </AuthPageLayout>
        }
      />
      <Route path="/dashboard" element={<DashboardLayout />} />
      <Route path="/live-monitoring" element={<LiveMonitoringLayout />} />
      <Route path="/monitoring" element={<LiveMonitoringLayout />} />
      <Route path="/risk-prediction" element={<AIRiskPredictionLayout />} />
      <Route path="/predictions" element={<AIRiskPredictionLayout />} />
      <Route path="/gis-map" element={<GISRiskMapLayout />} />
      <Route path="/map" element={<GISRiskMapLayout />} />
      <Route
        path="/cascading-analysis"
        element={<CascadingAnalysisLayout />}
      />
      <Route
        path="/impact-assessment"
        element={<ImpactAssessmentLayout />}
      />
      <Route path="/alerts" element={<AlertsNotificationsLayout />} />
      <Route path="/reports" element={<ReportsHistoryLayout />} />
      <Route
        path="/safety-guidelines"
        element={<SafetyGuidelinesLayout />}
      />
      <Route path="/profile" element={<ProfileSettingsLayout />} />
      <Route path="/settings" element={<ProfileSettingsLayout />} />
      <Route path="*" element={<NotFoundLayout />} />
    </Routes>
  );
}

export default App;