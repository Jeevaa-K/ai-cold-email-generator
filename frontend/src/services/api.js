import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err.response?.data?.error || err.message || "Something went wrong.";
    return Promise.reject(new Error(message));
  }
);

export const generateEmail = (data) => api.post("/email/generate", data).then((r) => r.data.data);
export const getHistory = (page = 1, limit = 10) => api.get(`/history?page=${page}&limit=${limit}`).then((r) => r.data);
export const deleteEmail = (id) => api.delete(`/history/${id}`).then((r) => r.data);
export const clearHistory = () => api.delete("/history").then((r) => r.data);

export default api;
