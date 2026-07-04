const complaints = [
  {
    id: 1,
    area: "Ward 12",
    issue: "Garbage Overflow",
    priority: "High",
    status: "Pending",
  },
  {
    id: 2,
    area: "Ward 8",
    issue: "Plastic Waste",
    priority: "Medium",
    status: "Resolved",
  },
  {
    id: 3,
    area: "Ward 5",
    issue: "Illegal Dumping",
    priority: "High",
    status: "In Progress",
  },
];

function RecentComplaints() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-5">
        Recent Complaints
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b text-left">
            <th className="py-3">Area</th>
            <th>Issue</th>
            <th>Priority</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((item) => (
            <tr
              key={item.id}
              className="border-b hover:bg-gray-50"
            >
              <td className="py-4">{item.area}</td>

              <td>{item.issue}</td>

              <td>
                <span className="px-3 py-1 rounded-full bg-red-100 text-red-600 text-sm">
                  {item.priority}
                </span>
              </td>

              <td>
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-sm">
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentComplaints;