import { useEffect, useState, useCallback } from "react";
import { fetchJobs } from "../api/jobs.api";
import JobForm from "../components/JobForm";
import JobList from "../components/JobList";
import Navbar from "../components/Navbar";
import ExtensionTokenPanel from "../components/ExtensionTokenPanel";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const limit = 5;

  const loadJobs = useCallback(async () => {
    setLoading(true);
    const res = await fetchJobs({ page, limit, search });
    setJobs(res.data.data);
    setMeta(res.data.meta);
    setLoading(false);
  }, [page, search, limit]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs, page, search]);

  const nextPage = () => {
    if (meta && page < meta.totalPages) {
      setPage((p) => p + 1);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      setPage((p) => p - 1);
    }
  };

  return (
    <>
      <div style={{ margin: "0 auto", padding: "16px" }}>
        <Navbar />

        <div style={{ padding: "10px" }}>
          <JobForm onCreated={loadJobs} />

          {/* Search */}
          <div
            style={{
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              backgroundColor: "white",
              borderRadius: "8px",
              border: "2px solid #e5e7eb",
              padding: "2px",
              transition: "all 0.3s ease",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
            }}
          >
            <span
              style={{ padding: "0 12px", color: "#9ca3af", fontSize: "18px" }}
            >
              🔍
            </span>
            <input
              placeholder="Search by company or role..."
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              style={{
                flex: "1",
                border: "none",
                outline: "none",
                padding: "12px 16px",
                fontSize: "14px",
                backgroundColor: "transparent",
              }}
              onFocus={(e) => {
                e.target.parentElement.style.borderColor = "#3b82f6";
                e.target.parentElement.style.boxShadow =
                  "0 4px 12px rgba(59, 130, 246, 0.15)";
              }}
              onBlur={(e) => {
                e.target.parentElement.style.borderColor = "#e5e7eb";
                e.target.parentElement.style.boxShadow =
                  "0 2px 8px rgba(0, 0, 0, 0.05)";
              }}
            />
          </div>

          {loading ? (
            <p style={{ color: "#555" }}>Fetching your jobs…</p>
          ) : (
            <>
              <JobList jobs={jobs} onUpdated={loadJobs} />

              {/* Pagination */}
              {meta && meta.totalPages > 1 && (
                <div style={{ marginTop: "10px" }}>
                  <button onClick={prevPage} disabled={page === 1}>
                    Previous
                  </button>

                  <span style={{ margin: "0 10px" }}>
                    Page {page} of {meta.totalPages}
                  </span>

                  <button
                    onClick={nextPage}
                    disabled={page === meta.totalPages}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <ExtensionTokenPanel />
      </div>
    </>
  );
};

export default Jobs;
