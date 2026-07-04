const reports = [
  {
    title: "Daily Reports",
    value: "35",
    color: "text-blue-600",
  },
  {
    title: "Weekly Reports",
    value: "12",
    color: "text-green-600",
  },
  {
    title: "Monthly Reports",
    value: "6",
    color: "text-purple-600",
  },
  {
    title: "Yearly Reports",
    value: "2",
    color: "text-orange-600",
  },
];

function ReportStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      {reports.map((item) => (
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

export default ReportStats;