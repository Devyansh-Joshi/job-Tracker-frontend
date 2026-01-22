import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const FunnelChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const formatted = data.map((d) => ({
    status: d.status,
    count: d._count.status,
  }));

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Application Funnel</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={formatted}>
          <XAxis dataKey="status" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FunnelChart;
