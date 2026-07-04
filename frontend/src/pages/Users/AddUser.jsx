import { useState } from "react";
import { addUser } from "../../services/userService";
import { useNavigate } from "react-router-dom";

function AddUser() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "citizen",
    phone: "",
    status: "Active",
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
      await addUser(form);

      alert("User Added Successfully!");

      navigate("/users");
    } catch (err) {
      console.log(err);
      alert("Unable to add user");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">

      <h1 className="text-3xl font-bold text-green-700 mb-8">
        ➕ Add New User
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>
          <label className="font-semibold block mb-2">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>

        <div>
          <label className="font-semibold block mb-2">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>

        <div>
          <label className="font-semibold block mb-2">
            Phone Number
          </label>

          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>

        <div>
          <label className="font-semibold block mb-2">
            User Role
          </label>

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option value="admin">Admin</option>
            <option value="officer">Officer</option>
            <option value="citizen">Citizen</option>
          </select>
        </div>

        <div>
          <label className="font-semibold block mb-2">
            Status
          </label>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="flex gap-4 pt-4">

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl transition"
          >
            Save User
          </button>

          <button
            type="button"
            onClick={() => navigate("/users")}
            className="bg-gray-300 hover:bg-gray-400 px-8 py-3 rounded-xl"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddUser;