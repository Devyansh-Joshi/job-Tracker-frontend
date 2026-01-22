import { useState, useEffect } from "react";
import {
  generateExtensionToken,
  revokeExtensionToken,
  getExtensionTokenStatus,
} from "../api/extension.api";

const ExtensionTokenPanel = () => {
  const [hasToken, setHasToken] = useState(false);
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadStatus = async () => {
      try {
        const res = await getExtensionTokenStatus();
        setHasToken(res.data.hasActiveToken);
      } catch {
        setHasToken(false);
      }
    };

    loadStatus();
  }, []);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setMessage("");
      setToken("");

      const res = await generateExtensionToken();
      setToken(res.data.token);
      setHasToken(true);
      setMessage("Token generated. Copy it now — it will not be shown again.");
    } catch {
      setMessage("Failed to generate extension token");
    } finally {
      setLoading(false);
    }
  };

  const handleRevoke = async () => {
    const confirmed = window.confirm(
      "This will revoke the extension token. The extension will stop working. Continue?",
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setMessage("");
      await revokeExtensionToken();
      setToken("");
      setHasToken(false);
      setMessage("Extension token revoked successfully");
    } catch {
      setMessage("Failed to revoke extension token");
    } finally {
      setLoading(false);
    }
  };

  const copyToken = async () => {
    try {
      await navigator.clipboard.writeText(token);
      alert("Token copied to clipboard");
    } catch {
      alert("Failed to copy token");
    }
  };

  return (
    <div
      style={{
        marginTop: "30px",
        padding: "15px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        background: "#fafafa",
      }}
    >
      <h3>Browser Extension</h3>

      <p style={{ fontSize: "14px", color: "#555" }}>
        Generate a token to connect your Chrome extension. This token is shown
        only once.
      </p>

      {message && <p style={{ color: token ? "green" : "red" }}>{message}</p>}

      {token && (
        <div
          style={{
            padding: "8px",
            background: "#eee",
            borderRadius: "4px",
            wordBreak: "break-all",
          }}
        >
          <strong>Extension Token:</strong>
          <p style={{ fontSize: "12px" }}>{token}</p>

          <button onClick={copyToken}>Copy Token</button>
        </div>
      )}

      <div style={{ marginTop: "10px" }}>
        {!hasToken && (
          <button onClick={handleGenerate} disabled={loading}>
            {loading ? "Generating..." : "Generate Token"}
          </button>
        )}

        {hasToken && (
          <button
            onClick={handleRevoke}
            disabled={loading}
            style={{ marginLeft: "8px", color: "red" }}
          >
            Revoke Token
          </button>
        )}
      </div>
    </div>
  );
};

export default ExtensionTokenPanel;
