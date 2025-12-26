import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(data.email, data.password);
    navigate("/");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white px-6 py-8 rounded-xl w-80 shadow-lg space-y-4">
        <h2 className="text-xl font-bold text-center">Login</h2>

        <input type="email" placeholder="Email"
          className="input" value={data.email}
          onChange={(e) => setData({...data, email:e.target.value})} />

        <input type="password" placeholder="Password"
          className="input" value={data.password}
          onChange={(e) => setData({...data, password:e.target.value})} />

        <button type="submit"
          className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900">
          Login
        </button>
      </form>
    </div>
  );
}
