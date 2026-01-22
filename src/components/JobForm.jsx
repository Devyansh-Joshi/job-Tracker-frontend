import { useState } from "react";
import { createJob } from "../api/jobs.api";
import { primaryBtn } from "../styles/ui";

const JobForm = ({ onCreated }) => {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [platform, setPlatform] = useState("LINKEDIN");
  const [notes, setNotes] = useState("");

  const [jobUrl, setJobUrl] = useState("");
  const [resumeLink, setResumeLink] = useState("");
  const [techInput, setTechInput] = useState("");
  const [appliedDate, setAppliedDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!company || !role) {
      setError("Company and role are required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const techStack = techInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      await createJob({
        company,
        role,
        platform,
        status: "APPLIED",
        appliedDate: appliedDate
          ? new Date(appliedDate).toISOString()
          : new Date().toISOString(),
        jobUrl: jobUrl || undefined,
        resumeLink: resumeLink || undefined,
        techStack,
        notes: notes || undefined,
      });

      // Reset form
      setCompany("");
      setRole("");
      setPlatform("LINKEDIN");
      setJobUrl("");
      setResumeLink("");
      setTechInput("");
      setAppliedDate("");
      setNotes("");

      onCreated();
    } catch (err) {
      setError(`${err};Failed to create job`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "24px",
        borderRadius: "12px",
        marginBottom: "20px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        border: "1px solid #e5e7eb",
      }}
    >
      <h3
        style={{
          marginTop: "0",
          marginBottom: "24px",
          fontSize: "18px",
          color: "#1f2937",
          fontWeight: "600",
        }}
      >
        Add New Job
      </h3>

      {error && (
        <p
          style={{
            color: "#dc2626",
            marginBottom: "15px",
            padding: "10px",
            backgroundColor: "#fee2e2",
            borderRadius: "4px",
          }}
        >
          {error}
        </p>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <input
          placeholder="Company *"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ddd",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
        />

        <input
          placeholder="Role *"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ddd",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
        />

        <div style={{ display: "flex", gap: "12px" }}>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            style={{
              flex: "1",
              padding: "10px",
              borderRadius: "4px",
              border: "1px solid #ddd",
              fontSize: "14px",
              boxSizing: "border-box",
              backgroundColor: "white",
            }}
          >
            <option value="LINKEDIN">LinkedIn</option>
            <option value="INDEED">Indeed</option>
            <option value="WELLFOUND">Wellfound</option>
            <option value="COMPANY_SITE">Company Site</option>
            <option value="REFERRAL">Referral</option>
            <option value="OTHER">Other</option>
          </select>

          <input
            type="date"
            value={appliedDate}
            onChange={(e) => setAppliedDate(e.target.value)}
            style={{
              flex: "1",
              padding: "10px",
              borderRadius: "4px",
              border: "1px solid #ddd",
              fontSize: "14px",
              boxSizing: "border-box",
            }}
          />
        </div>

        <input
          placeholder="Job Link (optional)"
          value={jobUrl}
          onChange={(e) => setJobUrl(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ddd",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
        />

        <input
          placeholder="Resume Link used (optional)"
          value={resumeLink}
          onChange={(e) => setResumeLink(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ddd",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
        />

        <input
          placeholder="Tech stack (comma separated)"
          value={techInput}
          onChange={(e) => setTechInput(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ddd",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
        />

        <textarea
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ddd",
            fontSize: "14px",
            boxSizing: "border-box",
            fontFamily: "system-ui, Avenir, Helvetica, Arial, sans-serif",
            resize: "vertical",
          }}
        />

        <button
          onClick={submit}
          disabled={loading}
          style={{
            ...primaryBtn,
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            fontWeight: "bold",
            backgroundColor: "#000",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? "Adding..." : "Add Job"}
        </button>
      </div>
    </div>
  );
};

export default JobForm;
