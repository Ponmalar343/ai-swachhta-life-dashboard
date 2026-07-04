import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/settings",
});

// ==========================
// GET SETTINGS
// ==========================
export const getSettings = async () => {
  try {
    const response = await API.get("");
    return response.data;
  } catch (error) {
    console.error("Error fetching settings:", error);
    throw error;
  }
};

// ==========================
// UPDATE SETTINGS
// ==========================
export const updateSettings = async (settingsData) => {
  try {
    const response = await API.put("", settingsData);
    return response.data;
  } catch (error) {
    console.error("Error updating settings:", error);
    throw error;
  }
};