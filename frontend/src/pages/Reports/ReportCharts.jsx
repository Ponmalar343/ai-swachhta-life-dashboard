import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", reports: 20 },
  { month: "Feb", reports: 30 },
  { month: "Mar", reports: 40 },
  { month: "Apr", reports: 35 },
  { month: "May", reports: 50 },
  { month: "Jun", reports: 45 },
];

function ReportCharts() {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <h2 className="text-xl font-bold mb-4">
        Reports Generated
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="month"/>
          <YAxis/>
          <Tooltip/>
          <Bar dataKey="reports" fill="#16a34a"/>
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default ReportCharts;