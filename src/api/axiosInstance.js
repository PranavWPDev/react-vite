import axios from "axios";
import store from "../app/store";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8082";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  try {
    const token = store.getState()?.auth?.token || localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    console.log("[API →]", config.method?.toUpperCase(), config.baseURL + config.url, token ? "AUTH" : "NO-AUTH");
  } catch (e) {}
  return config;
}, (err) => Promise.reject(err));

api.interceptors.response.use((resp) => {
  console.log("[API ←]", resp.config.url, resp.status);
  return resp;
}, (err) => {
  console.error("[API ERROR]", err.config?.url, err.response?.status, err.response?.data ?? err.message);
  return Promise.reject(err);
});

export default api;
