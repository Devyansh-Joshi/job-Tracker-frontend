import { useState } from "react";
import { updateJob, deleteJob } from "../api/jobs.api";
import { dangerBtn, secondaryBtn } from "../styles/ui";

const isStale = (lastActivityAt) => {
  const TEN_DAYS = 10 * 24 * 60 * 60 * 1000;
  return Date.now() - new Date(lastActivityAt).getTime() > TEN_DAYS;
};
const statusColors = {
  APPLIED: "#2563eb",
  INTERVIEW: "#f59e0b",
  OFFER: "#16a34a",
  REJECTED: "#dc2626",
};
const JobCard = ({ job, onUpdated }) => {
  const stale = isStale(job.lastActivityAt);
  const [editing, setEditing] = useState(false);

  const [status, setStatus] = useState(job.status);
  const [notes, setNotes] = useState(job.notes || "");
  const [followUpDate, setFollowUpDate] = useState(
    job.followUpDate ? job.followUpDate.split("T")[0] : "",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const saveChanges = async () => {
    try {
      setLoading(true);
      setError("");
      await updateJob(job.id, {
        status,
        notes,
        followUpDate: followUpDate || null,
      });
      setEditing(false);
      onUpdated();
    } catch {
      setError("Failed to update job");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      await deleteJob(job.id);
      onUpdated();
    } catch {
      setError("Failed to delete job");
    }
  };

  return (
    <div
      style={{
        backgroundColor: stale ? "#f9fafb" : "#ffffff",
        border: stale ? "1px solid #e5e7eb" : "1px solid #e5e7eb",
        padding: "16px",
        marginBottom: "12px",
        borderRadius: "10px",
        borderLeft: stale ? "4px solid #d1d5db" : "4px solid #3b82f6",
        boxShadow: stale
          ? "0 1px 3px rgba(0, 0, 0, 0.05)"
          : "0 4px 12px rgba(59, 130, 246, 0.1)",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        if (!stale) {
          e.currentTarget.style.boxShadow =
            "0 8px 16px rgba(59, 130, 246, 0.15)";
          e.currentTarget.style.transform = "translateY(-2px)";
        }
      }}
      onMouseLeave={(e) => {
        if (!stale) {
          e.currentTarget.style.boxShadow =
            "0 4px 12px rgba(59, 130, 246, 0.1)";
          e.currentTarget.style.transform = "translateY(0)";
        }
      }}
    >
      {error && (
        <p
          style={{
            color: "#dc2626",
            marginBottom: "10px",
            padding: "8px 12px",
            backgroundColor: "#fee2e2",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          {error}
        </p>
      )}
      <h3
        style={{
          marginBottom: "12px",
          marginTop: "0",
          fontSize: "20px",
          fontWeight: "600",
          color: "#1f2937",
        }}
      >
        {job.company}
      </h3>

      {!editing ? (
        <>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                background: statusColors[job.status],
                color: "white",
                fontSize: "12px",
                fontWeight: "600",
                boxShadow: `0 2px 8px ${statusColors[job.status]}40`,
              }}
            >
              {job.status}
            </div>

            <p style={{ margin: "0", color: "#374151", fontSize: "14px" }}>
              <strong style={{ color: "#1f2937" }}>Role:</strong> {job.role}
            </p>

            <p style={{ margin: "0", color: "#374151", fontSize: "14px" }}>
              <strong style={{ color: "#1f2937" }}>Platform:</strong>{" "}
              {job.platform}
            </p>
            <p style={{ margin: "0", color: "#374151", fontSize: "14px" }}>
              <strong style={{ color: "#1f2937" }}>Applied:</strong>{" "}
              {new Date(job.appliedDate).toLocaleDateString()}
            </p>
          </div>

          {job.techStack?.length > 0 && (
            <div style={{ marginBottom: "12px" }}>
              <strong style={{ color: "#1f2937", fontSize: "14px" }}>
                Tech:
              </strong>{" "}
              {job.techStack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    margin: "4px 4px 0 4px",
                    padding: "4px 10px",
                    background: "#e5e7eb",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "#374151",
                    display: "inline-block",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {job.notes && (
            <p style={{ margin: "8px 0", fontSize: "14px", color: "#4b5563" }}>
              <strong style={{ color: "#1f2937" }}>Notes:</strong> {job.notes}
            </p>
          )}

          {job.followUpDate && (
            <p style={{ margin: "8px 0", fontSize: "14px", color: "#4b5563" }}>
              <strong style={{ color: "#1f2937" }}>Follow up:</strong>{" "}
              {new Date(job.followUpDate).toLocaleDateString()}
            </p>
          )}

          <div
            style={{
              marginTop: "12px",
              marginBottom: "12px",
              display: "flex",
              gap: "16px",
            }}
          >
            {job.jobUrl && (
              <a
                href={job.jobUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#3b82f6",
                  fontSize: "14px",
                  fontWeight: "500",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = "#2563eb";
                  e.target.style.textDecoration = "underline";
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = "#3b82f6";
                  e.target.style.textDecoration = "none";
                }}
              >
                🔗 Job
              </a>
            )}{" "}
            {job.resumeLink && (
              <a
                href={job.resumeLink}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#3b82f6",
                  fontSize: "14px",
                  fontWeight: "500",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = "#2563eb";
                  e.target.style.textDecoration = "underline";
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = "#3b82f6";
                  e.target.style.textDecoration = "none";
                }}
              >
                📄 Resume
              </a>
            )}
          </div>
          <hr style={{ margin: "8px 0", opacity: 0.3 }} />
          <div style={{ display: "flex", gap: "8px" }}>
            <button style={secondaryBtn} onClick={() => setEditing(true)}>
              Edit
            </button>
            <button style={dangerBtn} onClick={handleDelete}>
              Delete
            </button>
          </div>
        </>
      ) : (
        <>
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="APPLIED">Applied</option>
            <option value="INTERVIEW">Interview</option>
            <option value="OFFER">Offer</option>
            <option value="REJECTED">Rejected</option>
          </select>

          <label>Notes</label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <label>Follow-up date</label>
          <input
            type="date"
            value={followUpDate}
            onChange={(e) => setFollowUpDate(e.target.value)}
          />

          <div style={{ marginTop: "8px" }}>
            <button onClick={saveChanges} disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              style={{ marginLeft: "6px" }}
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          </div>
        </>
      )}

      <p
        style={{
          fontSize: "12px",
          marginTop: "12px",
          marginBottom: "0",
          color: "#9ca3af",
          fontStyle: "italic",
        }}
      >
        Last activity: {new Date(job.lastActivityAt).toLocaleDateString()}
      </p>
    </div>
  );
};

export default JobCard;
