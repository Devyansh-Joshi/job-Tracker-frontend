import api from "./axios";

const withRange = (params) => ({ params });

export const getSummary = (range) =>
  api.get("/analytics/summary", withRange(range));

export const getFunnel = (range) =>
  api.get("/analytics/funnel", withRange(range));

export const getByPlatform = (range) =>
  api.get("/analytics/platforms", withRange(range));

export const getByTech = (range) =>
  api.get("/analytics/tech", withRange(range));

export const getActivityStatus = () => api.get("/analytics/activity");
