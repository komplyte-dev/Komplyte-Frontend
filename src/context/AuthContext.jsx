import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

const API = import.meta.env.VITE_API_BASE_URL; // Railway URL env me rakho!

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      axios.get(`${API}/api/v1/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setUser(res.data.data))
      .catch(() => logout());
    }
  }, []);

  const login = async (email, password) => {
    const res = await axios.post(`${API}/api/v1/auth/login`, { email, password });
    localStorage.setItem("token", res.data.data.access_token);
    setUser(res.data.data.user);
  };

  const register = async (email, password) => {
    await axios.post(`${API}/api/v1/auth/register`, { email, password });
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
