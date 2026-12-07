import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});

export const registerUser = (payload) => api.post("/users/register", payload);
export const loginUser = (payload) => api.post("/users/login", payload);
export const logoutUser = () => api.post("/users/logout");
export const getMe = () => api.get("/users/me");

export const getTasks = () => api.get("/tasks");
export const createTask = (payload) => api.post("/tasks", payload);
export const updateTask = (id, payload) => api.put(`/tasks/${id}`, payload);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export const summarizeTasks = (payload) => api.post("/tasks/ai/summarize", payload);

export default api;
