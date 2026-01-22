import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const TechBar = ({ data }) => {
  if (!data || Object.keys(data).length === 0) return null;

  const formatted = Object.entries(data).map(([name, count]) => ({
    name,
    count,
  }));

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Tech Stack Distribution</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={formatted}>
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TechBar;
