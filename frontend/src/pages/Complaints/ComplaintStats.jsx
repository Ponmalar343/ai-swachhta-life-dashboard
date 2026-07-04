const stats = [
  {
    title: "Total Complaints",
    value: "1245",
    color: "bg-blue-500",
  },
  {
    title: "Pending",
    value: "235",
    color: "bg-yellow-500",
  },
  {
    title: "Resolved",
    value: "1010",
    color: "bg-green-500",
  },
  {
    title: "High Priority",
    value: "41",
    color: "bg-red-500",
  },
];

function ComplaintStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      {stats.map((item) => (

        <div
          key={item.title}
          className="bg-white rounded-xl shadow-md p-6"
        >
          <div className={`w-3 h-3 rounded-full ${item.color}`}></div>

          <h3 className="text-gray-500 mt-3">
            {item.title}
          </h3>

          <h1 className="text-3xl font-bold mt-2">
            {item.value}
          </h1>

        </div>

      ))}

    </div>
  );
}

export default ComplaintStats;