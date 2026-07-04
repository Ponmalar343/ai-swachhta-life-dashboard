import ProfileSettings from "./ProfileSettings";
import NotificationSettings from "./NotificationSettings";
import SecuritySettings from "./SecuritySettings";
import AISettings from "./AISettings";
import SystemSettings from "./SystemSettings";

function Settings() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Settings
        </h1>

        <p className="text-gray-500">
          Manage your account and application preferences
        </p>
      </div>

      <ProfileSettings />

      <NotificationSettings />

      <SecuritySettings />

      <AISettings />

      <SystemSettings />

    </div>
  );
}

export default Settings;