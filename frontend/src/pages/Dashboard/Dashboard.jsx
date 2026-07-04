import { useEffect, useState } from "react";

import StatsCard from "../../components/Cards/StatsCard";
import WasteChart from "../../components/Charts/WasteChart";
import WastePieChart from "../../components/Charts/WastePieChart";
import AIInsights from "../../components/AI/AIInsights";
import RecentComplaints from "../../components/Common/RecentComplaints";
import LifeScore from "../../components/Life/LifeScore";
import ActivityTimeline from "../../components/Timeline/ActivityTimeline";

function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/analytics")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          🌱 AI Dashboard
        </h1>

        <p className="text-gray-500">
          Swachhta & LiFE Monitoring System
        </p>
      </div>

      {/* Statistics (NOW DYNAMIC) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatsCard
          title="Total Complaints"
          value={stats ? stats.total_complaints : "Loading..."}
          color="text-blue-600"
        />

        <StatsCard
          title="Resolved"
          value={stats ? stats.resolved : "Loading..."}
          color="text-green-600"
        />

        <StatsCard
          title="Pending"
          value={stats ? stats.pending : "Loading..."}
          color="text-red-600"
        />

        <StatsCard
          title="Top Issue"
          value={stats ? stats.top_issue : "Loading..."}
          color="text-purple-600"
        />

      </div>

      {/* Waste Chart + AI Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <WasteChart />
        </div>

        <AIInsights />
      </div>

      {/* Pie Chart + Complaints */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <WastePieChart />
        <RecentComplaints />
      </div>

      {/* LiFE Score + Activity Timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <LifeScore />
        <ActivityTimeline />
      </div>

    </div>
  );
}

export default Dashboard;