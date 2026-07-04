import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById, updateUser } from "../../services/userService";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "citizen",
    status: "Active",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const data = await getUserById(id);

      setForm({
        name: data.name || "",
        email: data.email || "",
        phone: data.phone || "",
        role: data.role || "citizen",
        status: data.status || "Active",
      });

      setLoading(false);
    } catch (error) {
      console.log(error);
      alert("Unable to load user.");
      navigate("/users");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateUser(id, form);

      alert("User updated successfully!");

      navigate("/users");
    } catch (error) {
      console.log(error);
      alert("Unable to update user.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <h2 className="text-2xl font-semibold text-green-700">
          Loading User...
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">

      <h1 className="text-3xl font-bold text-green-700 mb-8">
        ✏️ Edit User
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block font-semibold mb-2">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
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
          <label className="block font-semibold mb-2">
            Role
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
          <label className="block font-semibold mb-2">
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

        <div className="flex gap-4 pt-5">

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl transition"
          >
            Update User
          </button>

          <button
            type="button"
            onClick={() => navigate("/users")}
            className="bg-gray-300 hover:bg-gray-400 px-8 py-3 rounded-xl transition"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditUser;