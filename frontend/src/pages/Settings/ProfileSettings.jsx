import { useEffect, useState } from "react";
import { getSettings, updateSettings } from "../../services/settingsService";

function ProfileSettings() {
  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    designation: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getSettings();

      setProfile({
        fullName: data.fullName || "",
        email: data.email || "",
        phone: data.phone || "",
        designation: data.designation || "",
      });
    } catch (error) {
      console.log(error);
      alert("Unable to load profile settings.");
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      await updateSettings(profile);
      alert("Profile updated successfully!");
    } catch (error) {
      console.log(error);
      alert("Unable to save profile.");
    }
  };

  return (
    <div className="bg-white shadow rounded-xl p-6">

      <h2 className="text-xl font-bold mb-4">
        Profile Information
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <input
          type="text"
          name="fullName"
          value={profile.fullName}
          onChange={handleChange}
          placeholder="Full Name"
          className="border rounded-lg p-3"
        />

        <input
          type="email"
          name="email"
          value={profile.email}
          onChange={handleChange}
          placeholder="Email Address"
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="phone"
          value={profile.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="designation"
          value={profile.designation}
          onChange={handleChange}
          placeholder="Designation"
          className="border rounded-lg p-3"
        />

      </div>

      <button
        onClick={handleSave}
        className="mt-5 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
      >
        Save Profile
      </button>

    </div>
  );
}

export default ProfileSettings;