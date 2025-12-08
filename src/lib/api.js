import axios from "axios";

const api = axios.create({
  baseURL: "https://web-production-be9c3.up.railway.app/api/v1",
});

// Agar token store karoge (localStorage), to yaha attach kar sakte ho:
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
