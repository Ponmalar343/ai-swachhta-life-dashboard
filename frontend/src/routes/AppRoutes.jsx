import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "../auth/AuthContext";
import ProtectedRoute from "../auth/ProtectedRoute";

import DashboardLayout from "../layouts/DashboardLayout";

import Login from "../pages/Auth/Login";

import Dashboard from "../pages/Dashboard/Dashboard";
import Complaints from "../pages/Complaints/Complaints";
import Analytics from "../pages/Analytics/Analytics";
import Reports from "../pages/Reports/Reports";
import Settings from "../pages/Settings/Settings";
import AIInsightsPage from "../pages/AIInsights/AIInsightsPage";

import Users from "../pages/Users/Users";
import AddUser from "../pages/Users/AddUser";
import EditUser from "../pages/Users/EditUser";

import LiveMap from "../pages/LiveMap/LiveMap";

function AppRoutes() {
  const { user } = useAuth();

  return (
    <BrowserRouter>

      <Routes>

        {/* Login */}
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/" replace />
            ) : (
              <Login />
            )
          }
        />

        {/* Protected Dashboard */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >

          <Route path="/" element={<Dashboard />} />

          <Route path="/complaints" element={<Complaints />} />

          <Route path="/analytics" element={<Analytics />} />

          <Route path="/reports" element={<Reports />} />

          <Route path="/ai" element={<AIInsightsPage />} />

          <Route path="/live-map" element={<LiveMap />} />

          <Route path="/settings" element={<Settings />} />

          <Route path="/users" element={<Users />} />

          <Route path="/users/add" element={<AddUser />} />

          <Route path="/users/edit/:id" element={<EditUser />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;