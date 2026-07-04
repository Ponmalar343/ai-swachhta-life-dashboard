import {
  BellIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";

function Navbar() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6">

      {/* Search */}
      <div className="flex items-center bg-slate-100 rounded-lg px-3 py-2 w-96">

        <MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />

        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none ml-2 w-full"
        />

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">

        <BellIcon className="w-6 h-6 cursor-pointer text-gray-600" />

        <div className="flex items-center gap-3">

          <img
            src="https://i.pravatar.cc/100"
            alt="Profile"
            className="w-10 h-10 rounded-full"
          />

          <div>
            <h3 className="font-semibold">
              {user?.name}
            </h3>

            <p className="text-sm text-gray-500">
              {user?.role}
            </p>
          </div>

        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
        >
          Logout
        </button>

      </div>

    </header>
  );
}

export default Navbar;