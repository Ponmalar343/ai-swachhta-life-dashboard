import { useState } from "react";

function AddComplaint({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    id: "",
    category: "",
    area: "",
    status: "Pending",
    priority: "Medium",
    date: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://127.0.0.1:5000/complaints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        id: Number(form.id),
      }),
    });

    const result = await response.json();
    console.log(result);

    if (response.ok) {
      alert("Complaint Added Successfully!");

      onSuccess();

      setTimeout(() => {
        onClose();
      }, 300);

    } else {
      alert(result.message || "Failed to add complaint.");
    }

  } catch (error) {
    console.error(error);
    alert("Server connection failed.");
  }
};

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white rounded-xl p-6 w-[500px] shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Add Complaint</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="number"
            name="id"
            placeholder="Complaint ID"
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Waste Category"
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <input
            type="text"
            name="area"
            placeholder="Area"
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <select
            name="status"
            onChange={handleChange}
            className="w-full border p-3 rounded"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

          <select
            name="priority"
            onChange={handleChange}
            className="w-full border p-3 rounded"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <input
            type="date"
            name="date"
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded bg-gray-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded bg-green-600 text-white"
            >
              Save
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default AddComplaint;