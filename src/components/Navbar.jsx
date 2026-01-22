import { useLocation } from "react-router-dom";
import { getUserFromToken, logout } from "../utils/auth";

const Navbar = () => {
  const user = getUserFromToken();
  const location = useLocation();
  const isAnalyticsPage = location.pathname === "/analytics";

  return (
    <div
      style={{
        borderBottom: "2px solid #e5e7eb",
        marginBottom: "24px",
        paddingBottom: "16px",
        paddingTop: "16px",
        paddingX: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <a href="/">
        <strong style={{ margin: "0 20px", fontSize: "30px", color: "#fff" }}>
          JobTrackr
        </strong>
      </a>

      <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
        {!isAnalyticsPage && (
          <a
            href="/analytics"
            style={{
              marginRight: "0",
              textDecoration: "none",
              fontWeight: "500",
              color: "#fff",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.color = "#2563eb";
              e.target.style.textDecoration = "underline";
            }}
            onMouseLeave={(e) => {
              e.target.style.color = "#fff";
              e.target.style.textDecoration = "none";
            }}
          >
            Analytics
          </a>
        )}

        {user ? (
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <span
              style={{ marginRight: "10px", color: "#fff", fontSize: "14px" }}
            >
              {user.email}
            </span>
            <button
              onClick={logout}
              style={{
                padding: "6px 16px",
                backgroundColor: "#ef4444",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "500",
                transition: "all 0.3s ease",
                marginRight: "20px",
              }}
            >
              Logout
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Navbar;
