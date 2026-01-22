const Card = ({ title, value }) => (
  <div
    style={{
      backgroundColor: "white",
      border: "1px solid #e5e7eb",
      padding: "16px",
      borderRadius: "10px",
      minWidth: "160px",
      flex: "1",
      minHeight: "100px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
      transition: "all 0.3s ease",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
      e.currentTarget.style.transform = "translateY(-2px)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.05)";
      e.currentTarget.style.transform = "translateY(0)";
    }}
  >
    <h4
      style={{
        margin: "0 0 8px 0",
        color: "#6b7280",
        fontSize: "13px",
        fontWeight: "500",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
      }}
    >
      {title}
    </h4>
    <strong style={{ fontSize: "28px", color: "#1f2937" }}>{value}</strong>
  </div>
);

const AnalyticsCards = ({ summary, activity }) => {
  if (!summary || !activity) return null;

  return (
    <div
      style={{
        display: "flex",
        gap: "16px",
        flexWrap: "wrap",
        marginBottom: "24px",
        justifyContent: "space-between",
      }}
    >
      <Card title="Total Applications" value={summary.totalApplications} />
      <Card title="Interviews" value={summary.interviews} />
      <Card title="Offers" value={summary.offers} />
      <Card
        title="Interview Rate"
        value={`${summary.interviewRate.toFixed(1)}%`}
      />
      <Card title="Offer Rate" value={`${summary.offerRate.toFixed(1)}%`} />
      <Card title="Active Jobs" value={activity.active} />
      <Card title="Stale Jobs" value={activity.stale} />
    </div>
  );
};

export default AnalyticsCards;
