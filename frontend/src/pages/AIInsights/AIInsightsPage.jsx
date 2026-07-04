import AIStatistics from "./AIStatistics";
import WastePrediction from "./WastePrediction";
import ComplaintPrediction from "./ComplaintPrediction";
import SmartSuggestions from "./SmartSuggestions";

function AIInsightsPage() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
            🤖 AI Insights
        </h1>

        <p className="text-gray-500">
            Artificial Intelligence Monitoring & Predictions
        </p>
      </div>

      <AIStatistics />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <WastePrediction />

        <ComplaintPrediction />

      </div>

      <SmartSuggestions />

    </div>
  );
}

export default AIInsightsPage;