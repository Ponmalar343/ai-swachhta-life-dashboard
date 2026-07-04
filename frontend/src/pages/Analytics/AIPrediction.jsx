function AIPrediction() {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold text-green-700 mb-4">
        🤖 AI Prediction
      </h2>

      <p>
        Plastic waste is expected to increase by
        <strong> 12% </strong>
        next month.
      </p>

      <p className="mt-3">
        Suggested Action:
      </p>

      <ul className="list-disc ml-6 mt-2">
        <li>Deploy additional collection vehicles</li>
        <li>Increase recycling awareness</li>
        <li>Schedule weekend cleanup drives</li>
      </ul>

    </div>
  );
}

export default AIPrediction;