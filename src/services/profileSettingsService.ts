export interface UserProfile {
  id: string | null;
  avatarUrl: string | null;
  fullName: string;
  emailAddress: string;
  mobileNumber: string;
  location: string;
}

export interface NotificationPreferences {
  emailNotifications: boolean;
  smsNotifications: boolean;
  riskAlerts: boolean;
  dailyDataBackup: boolean;
}

export async function fetchUserProfile(): Promise<UserProfile | null> {
  throw new Error("User profile integration is not configured.");
}

export async function updateUserProfile(
  _profile: UserProfile,
): Promise<UserProfile> {
  throw new Error("User profile update integration is not configured.");
}

export async function saveNotificationPreferences(
  _preferences: NotificationPreferences,
): Promise<void> {
  throw new Error("Notification preference integration is not configured.");
}
