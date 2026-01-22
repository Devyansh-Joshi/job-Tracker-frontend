import { useEffect, useState, useCallback } from "react";
import Navbar from "../components/Navbar";
import AnalyticsCards from "../components/AnalyticsCards";
import Funnel from "../components/Funnel";
import {
  getSummary,
  getFunnel,
  getByPlatform,
  getByTech,
  getActivityStatus,
} from "../api/analytics.api";
import FunnelChart from "../components/FunnelChart";
import PlatformPie from "../components/PlatformPie";
import TechBar from "../components/TechBar";

const Analytics = () => {
  const [summary, setSummary] = useState(null);
  const [funnel, setFunnel] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [tech, setTech] = useState({});
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rangeType, setRangeType] = useState("ALL");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const getPresetRange = (type) => {
    const today = new Date();
    const start = new Date(today);

    switch (type) {
      case "LAST_7":
        start.setDate(today.getDate() - 7);
        return {
          from: start.toISOString().split("T")[0],
          to: today.toISOString().split("T")[0],
        };

      case "LAST_30":
        start.setDate(today.getDate() - 30);
        return {
          from: start.toISOString().split("T")[0],
          to: today.toISOString().split("T")[0],
        };

      case "THIS_MONTH":
        return {
          from: new Date(today.getFullYear(), today.getMonth(), 1)
            .toISOString()
            .split("T")[0],
          to: today.toISOString().split("T")[0],
        };

      default:
        return {};
    }
  };

  const loadAnalytics = useCallback(async () => {
    setLoading(true);

    let range;

    if (rangeType === "CUSTOM") {
      range = from || to ? { from, to } : undefined;
    } else if (rangeType !== "ALL") {
      range = getPresetRange(rangeType);
    }

    const [summaryRes, funnelRes, platformRes, techRes, activityRes] =
      await Promise.all([
        getSummary(range),
        getFunnel(range),
        getByPlatform(range),
        getByTech(range),
        getActivityStatus(),
      ]);

    setSummary(summaryRes.data);
    setFunnel(funnelRes.data);
    setPlatforms(platformRes.data);
    setTech(techRes.data);
    setActivity(activityRes.data);

    setLoading(false);
  }, [rangeType, from, to]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics, rangeType, from, to]);

  if (loading) return <p>Loading analytics...</p>;

  return (
    <>
      <Navbar />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "24px" }}>
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "600",
            color: "#1f2937",
            marginTop: "0",
          }}
        >
          Analytics
        </h2>

        <div
          style={{
            marginBottom: "24px",
            backgroundColor: "white",
            padding: "16px",
            borderRadius: "10px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
            display: "flex",
            gap: "12px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <label style={{ fontWeight: "600", color: "#1f2937" }}>
            Time Range:
          </label>{" "}
          <select
            value={rangeType}
            onChange={(e) => {
              const value = e.target.value;
              setRangeType(value);

              if (value !== "CUSTOM") {
                const preset = getPresetRange(value);
                setFrom(preset.from || "");
                setTo(preset.to || "");
                setTimeout(loadAnalytics, 0);
              }
            }}
            style={{
              padding: "8px 12px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
              fontSize: "14px",
              backgroundColor: "white",
            }}
          >
            <option value="ALL">All time</option>
            <option value="LAST_7">Last 7 days</option>
            <option value="LAST_30">Last 30 days</option>
            <option value="THIS_MONTH">This month</option>
            <option value="CUSTOM">Custom range</option>
          </select>
          {rangeType === "CUSTOM" && (
            <>
              <input
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                style={{
                  padding: "8px 12px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  fontSize: "14px",
                }}
              />
              <input
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                style={{
                  padding: "8px 12px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  fontSize: "14px",
                }}
              />
              <button
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
                onClick={loadAnalytics}
              >
                Apply
              </button>
            </>
          )}
        </div>

        <AnalyticsCards summary={summary} activity={activity} />

        <div
          style={{
            padding: "20px",
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            marginBottom: "24px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
          }}
        >
          <FunnelChart data={funnel} />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              padding: "20px",
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
            }}
          >
            <PlatformPie data={platforms} />
          </div>

          <div
            style={{
              padding: "20px",
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
            }}
          >
            <TechBar data={tech} />
          </div>
        </div>

        <div
          style={{
            padding: "20px",
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            marginBottom: "24px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
          }}
        >
          <Funnel data={funnel} />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
            }}
          >
            <h3
              style={{
                marginTop: "0",
                color: "#1f2937",
                fontWeight: "600",
                fontSize: "18px",
              }}
            >
              Platforms
            </h3>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              {platforms.map((p) => (
                <div
                  key={p.platform}
                  style={{
                    padding: "10px 12px",
                    backgroundColor: "#f3f4f6",
                    borderRadius: "6px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ color: "#374151", fontWeight: "500" }}>
                    {p.platform}
                  </span>
                  <span
                    style={{
                      backgroundColor: "#3b82f6",
                      color: "white",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    {p._count.platform}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
            }}
          >
            <h3
              style={{
                marginTop: "0",
                color: "#1f2937",
                fontWeight: "600",
                fontSize: "18px",
              }}
            >
              Tech Stack
            </h3>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              {Object.entries(tech).map(([name, count]) => (
                <div
                  key={name}
                  style={{
                    padding: "10px 12px",
                    backgroundColor: "#f3f4f6",
                    borderRadius: "6px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ color: "#374151", fontWeight: "500" }}>
                    {name}
                  </span>
                  <span
                    style={{
                      backgroundColor: "#8b5cf6",
                      color: "white",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Analytics;
