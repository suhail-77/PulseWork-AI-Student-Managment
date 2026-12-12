import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api/documents",
  timeout: 120_000,
});

export const uploadPDF = (file) => {
  const body = new FormData();
  body.append("file", file);
  return api.post("/upload", body);
};

export const askQuestion = (question, documentId) =>
  api.post("/ask", { question, documentId });
