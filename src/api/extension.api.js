import api from "./axios";

export const generateExtensionToken = () => api.post("/extension/generate");

export const revokeExtensionToken = () => api.post("/extension/revoke");

export const getExtensionTokenStatus = () => api.get("/extension/status");
