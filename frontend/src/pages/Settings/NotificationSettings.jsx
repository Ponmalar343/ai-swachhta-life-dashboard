import { useEffect, useState } from "react";
import { getSettings, updateSettings } from "../../services/settingsService";

function NotificationSettings() {
  const [notification, setNotification] = useState({
    emailNotification: false,
    smsNotification: false,
    pushNotification: false,
  });

  useEffect(() => {
    loadNotificationSettings();
  }, []);

  const loadNotificationSettings = async () => {
    try {
      const data = await getSettings();

      setNotification({
        emailNotification: data.emailNotification,
        smsNotification: data.smsNotification,
        pushNotification: data.pushNotification,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setNotification({
      ...notification,
      [e.target.name]: e.target.checked,
    });
  };

  const handleSave = async () => {
    try {
      await updateSettings(notification);
      alert("Notification settings updated successfully!");
    } catch (err) {
      console.log(err);
      alert("Unable to save notification settings.");
    }
  };

  return (
    <div className="bg-white shadow rounded-xl p-6">

      <h2 className="text-xl font-bold mb-5">
        Notification Settings
      </h2>

      <div className="space-y-4">

        <label className="flex items-center justify-between">
          Email Notifications

          <input
            type="checkbox"
            name="emailNotification"
            checked={notification.emailNotification}
            onChange={handleChange}
          />
        </label>

        <label className="flex items-center justify-between">
          SMS Notifications

          <input
            type="checkbox"
            name="smsNotification"
            checked={notification.smsNotification}
            onChange={handleChange}
          />
        </label>

        <label className="flex items-center justify-between">
          Push Notifications

          <input
            type="checkbox"
            name="pushNotification"
            checked={notification.pushNotification}
            onChange={handleChange}
          />
        </label>

      </div>

      <button
        onClick={handleSave}
        className="mt-5 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
      >
        Save Notifications
      </button>

    </div>
  );
}

export default NotificationSettings;