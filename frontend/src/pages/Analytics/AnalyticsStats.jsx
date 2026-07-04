const stats = [
  {
    title: "Waste Collected",
    value: "245 Tons",
    color: "text-green-600",
  },
  {
    title: "CO₂ Saved",
    value: "18 Tons",
    color: "text-blue-600",
  },
  {
    title: "Recycling Rate",
    value: "81%",
    color: "text-purple-600",
  },
  {
    title: "LiFE Score",
    value: "92%",
    color: "text-orange-600",
  },
];

function AnalyticsStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      {stats.map((item) => (

        <div
          key={item.title}
          className="bg-white rounded-xl shadow p-6"
        >
          <h3 className="text-gray-500">
            {item.title}
          </h3>

          <h1 className={`text-3xl font-bold mt-3 ${item.color}`}>
            {item.value}
          </h1>
        </div>

      ))}

    </div>
  );
}

export default AnalyticsStats;