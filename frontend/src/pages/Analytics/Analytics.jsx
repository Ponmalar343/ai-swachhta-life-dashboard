import AnalyticsStats from "./AnalyticsStats";
import WasteTrendChart from "./WasteTrendChart";
import WasteCategoryChart from "./WasteCategoryChart";
import MonthlyPerformance from "./MonthlyPerformance";
import AIPrediction from "./AIPrediction";
import TopAreas from "./TopAreas";

function Analytics() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Analytics Dashboard
        </h1>

        <p className="text-gray-500">
          AI-powered Swachhta & LiFE Analytics
        </p>
      </div>

      <AnalyticsStats />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <WasteTrendChart />
        <WasteCategoryChart />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <MonthlyPerformance />
        <AIPrediction />
      </div>

      <TopAreas />

    </div>
  );
}

export default Analytics;