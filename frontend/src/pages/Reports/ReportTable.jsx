const reportData = [
  {
    id: 1,
    name: "Daily Report",
    date: "03-07-2026",
    status: "Completed",
  },
  {
    id: 2,
    name: "Weekly Report",
    date: "30-06-2026",
    status: "Completed",
  },
  {
    id: 3,
    name: "Monthly Report",
    date: "01-07-2026",
    status: "Pending",
  },
];

function ReportTable() {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">

      <table className="w-full">

        <thead className="bg-green-600 text-white">

          <tr>
            <th className="p-4">ID</th>
            <th>Report Name</th>
            <th>Date</th>
            <th>Status</th>
      
          </tr>

        </thead>

        <tbody>

          {reportData.map((item) => (

            <tr
              key={item.id}
              className="border-b hover:bg-gray-50"
            >
              <td className="p-4">{item.id}</td>

              <td>{item.name}</td>

              <td>{item.date}</td>

              <td>{item.status}</td>

             

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ReportTable;