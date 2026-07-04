import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", waste: 40 },
  { month: "Feb", waste: 55 },
  { month: "Mar", waste: 48 },
  { month: "Apr", waste: 70 },
  { month: "May", waste: 62 },
  { month: "Jun", waste: 80 },
];

function WasteTrendChart() {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <h2 className="text-xl font-bold mb-4">
        Waste Collection Trend
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3"/>
          <XAxis dataKey="month"/>
          <YAxis/>
          <Tooltip/>
          <Line dataKey="waste" stroke="#16a34a"/>
        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default WasteTrendChart;