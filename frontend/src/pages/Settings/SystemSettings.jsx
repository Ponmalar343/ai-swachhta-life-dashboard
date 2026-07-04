import { useEffect, useState } from "react";
import { getSettings, updateSettings } from "../../services/settingsService";

function SystemSettings() {
  const [system, setSystem] = useState({
    language: "English",
    theme: "Light Theme",
  });

  useEffect(() => {
    loadSystemSettings();
  }, []);

  const loadSystemSettings = async () => {
    try {
      const data = await getSettings();

      setSystem({
        language: data.language || "English",
        theme: data.theme || "Light Theme",
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setSystem({
      ...system,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      await updateSettings(system);
      alert("System Settings Updated Successfully!");
    } catch (err) {
      console.log(err);
      alert("Unable to update system settings.");
    }
  };

  return (
    <div className="bg-white shadow rounded-xl p-6">

      <h2 className="text-xl font-bold mb-4">
        System Settings
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <select
          name="language"
          value={system.language}
          onChange={handleChange}
          className="border rounded-lg p-3"
        >
          <option>English</option>
          <option>Tamil</option>
          <option>Hindi</option>
        </select>

        <select
          name="theme"
          value={system.theme}
          onChange={handleChange}
          className="border rounded-lg p-3"
        >
          <option>Light Theme</option>
          <option>Dark Theme</option>
        </select>

      </div>

      <button
        onClick={handleSave}
        className="mt-5 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg"
      >
        Save Settings
      </button>

    </div>
  );
}

export default SystemSettings;