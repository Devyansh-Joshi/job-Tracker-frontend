import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA66CC"];

const PlatformPie = ({ data }) => {
  if (!data || data.length === 0) return null;

  const formatted = data.map((p) => ({
    name: p.platform,
    value: p._count.platform,
  }));

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Applications by Platform</h3>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={formatted}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {formatted.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PlatformPie;
