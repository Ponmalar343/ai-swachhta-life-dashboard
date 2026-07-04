import {
  SparklesIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

function AIInsights() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 h-full">
      <div className="flex items-center gap-2 mb-6">
        <SparklesIcon className="w-7 h-7 text-green-600" />
        <h2 className="text-xl font-bold text-gray-800">
          AI Insights
        </h2>
      </div>

      <div className="space-y-4">

        <div className="flex gap-3 p-4 rounded-xl bg-green-50">
          <CheckCircleIcon className="w-6 h-6 text-green-600" />
          <div>
            <h3 className="font-semibold">
              Clean Zone
            </h3>
            <p className="text-sm text-gray-600">
              Ward 12 has maintained 95% cleanliness this week.
            </p>
          </div>
        </div>

        <div className="flex gap-3 p-4 rounded-xl bg-yellow-50">
          <ExclamationTriangleIcon className="w-6 h-6 text-yellow-600" />
          <div>
            <h3 className="font-semibold">
              Alert
            </h3>
            <p className="text-sm text-gray-600">
              Waste collection is delayed in Ward 8.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-slate-100 p-4">
          <h3 className="font-semibold mb-2">
            AI Recommendation
          </h3>

          <p className="text-sm text-gray-600">
            Increase waste collection frequency in high-density areas
            and promote segregation awareness through LiFE campaigns.
          </p>
        </div>

      </div>
    </div>
  );
}

export default AIInsights;