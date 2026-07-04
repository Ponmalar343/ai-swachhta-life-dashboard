const data = [
  {
    title: "Predictions",
    value: "234",
    color: "text-blue-600"
  },
  {
    title: "AI Accuracy",
    value: "96%",
    color: "text-green-600"
  },
  {
    title: "Waste Detected",
    value: "1250",
    color: "text-purple-600"
  },
  {
    title: "Recommendations",
    value: "86",
    color: "text-orange-600"
  }
];

function AIStatistics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      {data.map((item)=>(
        <div
          key={item.title}
          className="bg-white rounded-xl shadow p-6"
        >
          <h2 className="text-gray-500">
            {item.title}
          </h2>

          <h1 className={`text-3xl font-bold mt-3 ${item.color}`}>
            {item.value}
          </h1>
        </div>
      ))}

    </div>
  );
}

export default AIStatistics;