import { useState } from "react";
import {
  CalendarDays,
  Database,
  Info,
  Mail,
  MessageSquare,
  Pencil,
  Save,
  ShieldAlert,
  UserCircle,
  Wrench,
  X,
} from "lucide-react";
import type {
  NotificationPreferences,
  UserProfile,
} from "../services/profileSettingsService";

interface ProfileSettingsProps {
  profile?: UserProfile | null;
  notificationPreferences?: NotificationPreferences | null;
  onSaveProfile?: (profile: UserProfile) => Promise<void>;
  onSaveNotificationPreferences?: (
    preferences: NotificationPreferences,
  ) => Promise<void>;
}

type Feedback = {
  kind: "success" | "error" | "info";
  message: string;
} | null;

const emptyProfile: UserProfile = {
  id: null,
  avatarUrl: null,
  fullName: "",
  emailAddress: "",
  mobileNumber: "",
  location: "",
};

const defaultPreferences: NotificationPreferences = {
  emailNotifications: false,
  smsNotifications: false,
  riskAlerts: false,
  dailyDataBackup: false,
};

const preferenceOptions = [
  {
    key: "emailNotifications",
    label: "Email Notifications",
    icon: Mail,
  },
  {
    key: "smsNotifications",
    label: "SMS Notifications",
    icon: MessageSquare,
  },
  {
    key: "riskAlerts",
    label: "Risk Alerts",
    icon: ShieldAlert,
  },
  {
    key: "dailyDataBackup",
    label: "Data Backup (Daily)",
    icon: Database,
  },
] as const;

function profileFromInput(profile: UserProfile | null | undefined): UserProfile {
  return profile ? { ...profile } : { ...emptyProfile };
}

export default function ProfileSettings({
  profile = null,
  notificationPreferences = null,
  onSaveProfile,
  onSaveNotificationPreferences,
}: ProfileSettingsProps) {
  const [profileState, setProfileState] = useState(() => ({
    source: profile,
    value: profileFromInput(profile),
  }));
  const [preferenceState, setPreferenceState] = useState(() => ({
    source: notificationPreferences,
    value: notificationPreferences ?? { ...defaultPreferences },
  }));
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [maintenanceMessage, setMaintenanceMessage] = useState("");

  if (profileState.source !== profile) {
    setProfileState({
      source: profile,
      value: profileFromInput(profile),
    });
  }

  if (preferenceState.source !== notificationPreferences) {
    setPreferenceState({
      source: notificationPreferences,
      value: notificationPreferences ?? { ...defaultPreferences },
    });
  }

  const formProfile = profileState.value;
  const preferences = preferenceState.value;

  const handleCancel = () => {
    setProfileState({
      source: profile,
      value: profileFromInput(profile),
    });
    setIsEditing(false);
    setFeedback(null);
  };

  const handleProfileSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setIsSaving(true);
    setFeedback(null);

    try {
      if (onSaveProfile) {
        await onSaveProfile(formProfile);
        setFeedback({
          kind: "success",
          message: "Profile changes saved.",
        });
      } else {
        setFeedback({
          kind: "info",
          message:
            "Changes are saved for this page session only; account sync is not connected.",
        });
      }
      setIsEditing(false);
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Profile changes could not be saved.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePreferenceToggle = async (
    key: keyof NotificationPreferences,
  ) => {
    const updatedPreferences = {
      ...preferences,
      [key]: !preferences[key],
    };
    setPreferenceState((current) => ({
      ...current,
      value: updatedPreferences,
    }));

    if (!onSaveNotificationPreferences) {
      setFeedback({
        kind: "info",
        message:
          "Preference changes are local to this page until account sync is connected.",
      });
      return;
    }

    setFeedback(null);
    try {
      await onSaveNotificationPreferences(updatedPreferences);
      setFeedback({
        kind: "success",
        message: "Notification preferences saved.",
      });
    } catch (error) {
      setPreferenceState((current) => ({
        ...current,
        value: preferences,
      }));
      setFeedback({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Notification preferences could not be saved.",
      });
    }
  };

  const updateField = (field: keyof UserProfile, value: string) => {
    setProfileState((current) => ({
      ...current,
      value: { ...current.value, [field]: value },
    }));
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      {feedback && (
        <div
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
            feedback.kind === "error"
              ? "border-rose-400/25 bg-rose-400/[0.05] text-rose-200"
              : feedback.kind === "success"
                ? "border-emerald-400/25 bg-emerald-400/[0.05] text-emerald-200"
                : "border-cyan-400/20 bg-cyan-400/[0.04] text-cyan-100/80"
          }`}
          role={feedback.kind === "error" ? "alert" : "status"}
        >
          <Info className="mt-0.5 shrink-0" size={16} />
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)]">
        <section className="rounded-2xl border border-cyan-400/30 bg-[#0a192d] p-5 shadow-[0_0_24px_#00d9ff0b] sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="font-semibold text-white">User Profile</h2>
            {!isEditing ? (
              <button
                className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-3 py-2 text-xs font-medium text-cyan-100 transition hover:bg-cyan-400/20"
                onClick={() => {
                  setIsEditing(true);
                  setFeedback(null);
                }}
                type="button"
              >
                <Pencil size={14} />
                Edit Profile
              </button>
            ) : (
              <button
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-3 py-2 text-xs text-slate-300 transition hover:border-slate-400"
                onClick={handleCancel}
                type="button"
              >
                <X size={14} />
                Cancel
              </button>
            )}
          </div>

          <div className="mb-5 flex flex-col items-center border-b border-white/5 pb-5">
            {formProfile.avatarUrl ? (
              <img
                alt={
                  formProfile.fullName
                    ? `${formProfile.fullName} profile`
                    : "User profile"
                }
                className="h-16 w-16 rounded-full border border-cyan-300/50 object-cover shadow-[0_0_16px_#22d3ee22]"
                src={formProfile.avatarUrl}
              />
            ) : (
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-cyan-300/50 bg-cyan-400/10 text-cyan-200 shadow-[0_0_16px_#22d3ee22]">
                <UserCircle size={38} strokeWidth={1.5} />
              </span>
            )}
            <p className="mt-2 text-xs text-slate-500">
              {formProfile.fullName || "Profile photo unavailable"}
            </p>
          </div>

          <form className="space-y-3" onSubmit={handleProfileSubmit}>
            <label className="grid grid-cols-1 gap-1.5 sm:grid-cols-[130px_minmax(0,1fr)] sm:items-center sm:gap-3">
              <span className="text-xs font-medium text-slate-400">
                Full Name
              </span>
              <input
                autoComplete="name"
                className="min-w-0 rounded-lg border border-cyan-400/15 bg-[#071527] px-3 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-cyan-400/60 read-only:cursor-default"
                onChange={(event) => updateField("fullName", event.target.value)}
                placeholder="Not provided"
                readOnly={!isEditing}
                required={isEditing}
                value={formProfile.fullName}
              />
            </label>
            <label className="grid grid-cols-1 gap-1.5 sm:grid-cols-[130px_minmax(0,1fr)] sm:items-center sm:gap-3">
              <span className="text-xs font-medium text-slate-400">
                Email Address
              </span>
              <input
                autoComplete="email"
                className="min-w-0 rounded-lg border border-cyan-400/15 bg-[#071527] px-3 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-cyan-400/60 read-only:cursor-default"
                onChange={(event) =>
                  updateField("emailAddress", event.target.value)
                }
                placeholder="Not provided"
                readOnly={!isEditing}
                required={isEditing}
                type="email"
                value={formProfile.emailAddress}
              />
            </label>
            <label className="grid grid-cols-1 gap-1.5 sm:grid-cols-[130px_minmax(0,1fr)] sm:items-center sm:gap-3">
              <span className="text-xs font-medium text-slate-400">
                Mobile Number
              </span>
              <input
                autoComplete="tel"
                className="min-w-0 rounded-lg border border-cyan-400/15 bg-[#071527] px-3 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-cyan-400/60 read-only:cursor-default"
                onChange={(event) =>
                  updateField("mobileNumber", event.target.value)
                }
                placeholder="Not provided"
                readOnly={!isEditing}
                type="tel"
                value={formProfile.mobileNumber}
              />
            </label>
            <label className="grid grid-cols-1 gap-1.5 sm:grid-cols-[130px_minmax(0,1fr)] sm:items-center sm:gap-3">
              <span className="text-xs font-medium text-slate-400">
                Location
              </span>
              <input
                autoComplete="address-level2"
                className="min-w-0 rounded-lg border border-cyan-400/15 bg-[#071527] px-3 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-cyan-400/60 read-only:cursor-default"
                onChange={(event) => updateField("location", event.target.value)}
                placeholder="Not provided"
                readOnly={!isEditing}
                value={formProfile.location}
              />
            </label>

            {isEditing && (
              <div className="flex justify-end pt-2">
                <button
                  className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/40 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 px-4 py-2.5 text-sm font-medium text-cyan-100 shadow-[0_0_12px_#00d9ff18] transition hover:from-cyan-500/30 hover:to-blue-600/30 disabled:cursor-wait disabled:opacity-60"
                  disabled={isSaving}
                  type="submit"
                >
                  <Save size={16} />
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </form>
        </section>

        <section className="rounded-2xl border border-cyan-400/30 bg-[#0a192d] p-5 shadow-[0_0_24px_#00d9ff0b] sm:p-6">
          <h2 className="mb-4 font-semibold text-white">Settings</h2>
          <div className="divide-y divide-white/5">
            {preferenceOptions.map(({ key, label, icon: Icon }) => (
              <div
                className="flex items-center justify-between gap-4 py-3 first:pt-1"
                key={key}
              >
                <span className="flex items-center gap-2.5 text-sm text-slate-300">
                  <Icon className="text-cyan-300" size={16} />
                  {label}
                </span>
                <button
                  aria-checked={preferences[key]}
                  aria-label={label}
                  className={`relative h-5 w-10 shrink-0 rounded-full border transition ${
                    preferences[key]
                      ? "border-cyan-300/60 bg-emerald-500/80"
                      : "border-slate-600 bg-slate-800"
                  }`}
                  onClick={() => void handlePreferenceToggle(key)}
                  role="switch"
                  type="button"
                >
                  <span
                    className={`absolute top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow transition-all ${
                      preferences[key] ? "left-[21px]" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/5 pt-4">
            <span className="flex items-center gap-2.5 text-sm text-slate-300">
              <Wrench className="text-cyan-300" size={16} />
              System Maintenance
            </span>
            <button
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-3 py-2 text-xs font-medium text-cyan-100 transition hover:bg-cyan-400/20"
              onClick={() =>
                setMaintenanceMessage(
                  "Maintenance scheduling is not connected yet.",
                )
              }
              type="button"
            >
              <CalendarDays size={14} />
              Schedule
            </button>
          </div>

          <p aria-live="polite" className="mt-3 min-h-4 text-xs text-slate-500">
            {maintenanceMessage}
          </p>
          <p className="mt-2 border-t border-white/5 pt-3 text-[11px] leading-relaxed text-slate-600">
            Notification preferences are not yet synced to an account.
          </p>
        </section>
      </div>
    </div>
  );
}
