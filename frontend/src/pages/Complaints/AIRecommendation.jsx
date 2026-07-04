function AIRecommendation() {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold text-green-700 mb-4">
        🤖 AI Recommendation
      </h2>

      <div className="space-y-3">

        <p>
          <strong>Detected Waste:</strong> Plastic Waste
        </p>

        <p>
          <strong>Severity:</strong> High
        </p>

        <p>
          <strong>Suggested Action:</strong>
          Assign cleaning team within 24 hours.
        </p>

        <p>
          <strong>Recommended Vehicle:</strong>
          Mini Garbage Truck
        </p>

      </div>

    </div>
  );
}

export default AIRecommendation;