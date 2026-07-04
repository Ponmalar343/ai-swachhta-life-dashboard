import { NavLink } from "react-router-dom";

import {
  HomeIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  DocumentChartBarIcon,
  SparklesIcon,
  UsersIcon,
  Cog6ToothIcon,
  ArrowLeftOnRectangleIcon,
  MapIcon,
} from "@heroicons/react/24/outline";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: HomeIcon,
  },
  {
    name: "Complaints",
    path: "/complaints",
    icon: ClipboardDocumentListIcon,
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: ChartBarIcon,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: DocumentChartBarIcon,
  },
  {
    name: "AI Insights",
    path: "/ai",
    icon: SparklesIcon,
  },
  {
    name: "Users",
    path: "/users",
    icon: UsersIcon,
  },
  {
    name: "Live Map",
    path: "/live-map",
    icon: MapIcon,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Cog6ToothIcon,
  },
];

function Sidebar() {
  return (
    <aside className="w-72 bg-gradient-to-b from-green-700 to-green-900 text-white flex flex-col shadow-xl">

      {/* Logo */}
      <div className="p-6 border-b border-green-600">
        <h1 className="text-2xl font-bold">
          🌱 Swachhta AI
        </h1>
        <p className="text-sm text-green-200 mt-1">
          LiFE Dashboard
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-6 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-4 px-6 py-4 mx-3 mb-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-white text-green-700 shadow-lg font-semibold"
                    : "hover:bg-green-600"
                }`
              }
            >
              <Icon className="w-6 h-6" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

     

    </aside>
  );
}

export default Sidebar;