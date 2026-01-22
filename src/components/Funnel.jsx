const Funnel = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Application Funnel</h3>

      {data.map((stage) => (
        <div
          key={stage.status}
          style={{
            margin: "6px 0",
            padding: "8px",
            background: "#f4f4f4",
            borderRadius: "4px",
          }}
        >
          <strong>{stage.status}</strong>: {stage._count.status}
        </div>
      ))}
    </div>
  );
};

export default Funnel;
