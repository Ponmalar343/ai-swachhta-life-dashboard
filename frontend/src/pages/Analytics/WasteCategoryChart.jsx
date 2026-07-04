import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Plastic", value: 35 },
  { name: "Organic", value: 25 },
  { name: "E-Waste", value: 20 },
  { name: "Medical", value: 20 },
];

const colors = [
  "#16a34a",
  "#3b82f6",
  "#f97316",
  "#ef4444",
];

function WasteCategoryChart() {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <h2 className="text-xl font-bold mb-4">
        Waste Distribution
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
          >

            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={colors[index]}
              />
            ))}

          </Pie>

          <Tooltip/>

        </PieChart>
      </ResponsiveContainer>

    </div>
  );
}

export default WasteCategoryChart;