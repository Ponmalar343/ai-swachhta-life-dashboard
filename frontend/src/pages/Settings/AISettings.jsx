import { useEffect, useState } from "react";
import { getSettings, updateSettings } from "../../services/settingsService";

function AISettings() {
  const [aiSettings, setAiSettings] = useState({
    aiWasteDetection: false,
    aiRecommendation: false,
    autoClassification: false,
  });

  useEffect(() => {
    loadAISettings();
  }, []);

  const loadAISettings = async () => {
    try {
      const data = await getSettings();

      setAiSettings({
        aiWasteDetection: data.aiWasteDetection,
        aiRecommendation: data.aiRecommendation,
        autoClassification: data.autoClassification,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setAiSettings({
      ...aiSettings,
      [e.target.name]: e.target.checked,
    });
  };

  const handleSave = async () => {
    try {
      await updateSettings(aiSettings);
      alert("AI Settings Updated Successfully!");
    } catch (err) {
      console.log(err);
      alert("Unable to update AI settings.");
    }
  };

  return (
    <div className="bg-white shadow rounded-xl p-6">

      <h2 className="text-xl font-bold text-green-700 mb-4">
        AI Settings
      </h2>

      <div className="space-y-4">

        <label className="flex justify-between">
          Enable AI Waste Detection

          <input
            type="checkbox"
            name="aiWasteDetection"
            checked={aiSettings.aiWasteDetection}
            onChange={handleChange}
          />
        </label>

        <label className="flex justify-between">
          AI Recommendations

          <input
            type="checkbox"
            name="aiRecommendation"
            checked={aiSettings.aiRecommendation}
            onChange={handleChange}
          />
        </label>

        <label className="flex justify-between">
          Auto Complaint Classification

          <input
            type="checkbox"
            name="autoClassification"
            checked={aiSettings.autoClassification}
            onChange={handleChange}
          />
        </label>

      </div>

      <button
        onClick={handleSave}
        className="mt-5 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
      >
        Save AI Settings
      </button>

    </div>
  );
}

export default AISettings;