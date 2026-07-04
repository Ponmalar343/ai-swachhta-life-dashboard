const activities = [
  {
    time: "09:00 AM",
    activity: "Waste collected in Ward 12",
  },
  {
    time: "10:30 AM",
    activity: "Complaint #245 resolved",
  },
  {
    time: "12:15 PM",
    activity: "AI generated new recommendation",
  },
  {
    time: "03:00 PM",
    activity: "LiFE awareness campaign started",
  },
];

function ActivityTimeline() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-xl font-bold mb-5">
        📅 Recent Activities
      </h2>

      <div className="space-y-5">

        {activities.map((item, index) => (
          <div
            key={index}
            className="flex gap-4 items-start"
          >
            <div className="w-3 h-3 rounded-full bg-green-600 mt-2"></div>

            <div>
              <h3 className="font-semibold">
                {item.activity}
              </h3>

              <p className="text-sm text-gray-500">
                {item.time}
              </p>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default ActivityTimeline;