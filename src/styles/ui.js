export const primaryBtn = {
  padding: "8px 16px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
  color: "white",
  fontWeight: "500",
  transition: "all 0.3s ease",
  boxShadow: "0 2px 8px rgba(59, 130, 246, 0.3)",
};

export const dangerBtn = {
  ...primaryBtn,
  background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
  boxShadow: "0 2px 8px rgba(239, 68, 68, 0.3)",
};

export const secondaryBtn = {
  ...primaryBtn,
  background: "linear-gradient(135deg, #6b7280 0%, #4b5563 100%)",
  boxShadow: "0 2px 8px rgba(107, 114, 128, 0.3)",
};
