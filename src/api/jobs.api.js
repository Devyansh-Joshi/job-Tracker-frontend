import api from "./axios";

export const fetchJobs = ({ page = 1, limit = 5, search = "" }) =>
  api.get("/jobs", {
    params: { page, limit, search },
  });

export const createJob = (data) => api.post("/jobs", data);

export const updateJob = (id, data) => api.put(`/jobs/${id}`, data);

export const deleteJob = (id) => api.delete(`/jobs/${id}`);
