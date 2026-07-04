import { useState } from "react";

function SecuritySettings() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {

    if (
      !form.currentPassword ||
      !form.newPassword ||
      !form.confirmPassword
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (form.newPassword.length < 6) {
      alert("New password must be at least 6 characters.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Password changed successfully!");

    setForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="bg-white shadow rounded-xl p-6">

      <h2 className="text-xl font-bold mb-4">
        Security Settings
      </h2>

      <input
        type="password"
        name="currentPassword"
        value={form.currentPassword}
        onChange={handleChange}
        placeholder="Current Password"
        className="border rounded-lg p-3 w-full mb-4"
      />

      <input
        type="password"
        name="newPassword"
        value={form.newPassword}
        onChange={handleChange}
        placeholder="New Password"
        className="border rounded-lg p-3 w-full mb-4"
      />

      <input
        type="password"
        name="confirmPassword"
        value={form.confirmPassword}
        onChange={handleChange}
        placeholder="Confirm Password"
        className="border rounded-lg p-3 w-full"
      />

      <button
        onClick={handleSave}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
      >
        Change Password
      </button>

    </div>
  );
}

export default SecuritySettings;