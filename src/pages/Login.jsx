import { useState } from "react";
import api from "../services/api";
import useAuth from "../store/useAuth";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


export default function LoginPage() {
  const { setToken } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      setToken(res.data.token, res.data.user);
      alert("Đăng nhập thành công!");
      navigate("/"); 
    } catch (err) {
      setError(err.response?.data?.message || "Đăng nhập thất bại.");
    }
  };

 return (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="grid md:grid-cols-[58%_42%] bg-white shadow-xl rounded-2xl overflow-hidden w-[75%] max-w-4xl h-[640px]">
      
      <div className="w-full h-full bg-white flex items-center justify-start overflow-hidden">
        <img
          src="/img/imgLogin.png"
          alt="AISkin doctor"
          className="h-full w-auto object-contain select-none pointer-events-none"
        />
      </div>

      <div className="flex flex-col justify-center items-start w-full h-full bg-white pl-8 pr-6 -translate-x-4">
        <div className="max-w-[280px] w-full">
          <div className="flex items-center justify-center mb-3">
            <img
              src="/img/logo.png"
              alt="AISkin"
              className="h-10 w-auto object-contain"
            />
          </div>

          <h2 className="text-xl font-bold mb-1 text-center">Welcome back</h2>
          <p className="text-gray-500 mb-5 text-sm text-center">
            New to AISkin?{" "}
            <a href="/register" className="text-sky-500 hover:underline">
              Sign up
            </a>
          </p>

          <form onSubmit={handleLogin} className="space-y-3">
            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Email address
              </label>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Your password
              </label>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>

            {error && (
              <p className="text-red-500 text-xs text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-sky-500 text-white py-2 rounded-md font-medium text-sm hover:bg-sky-600 transition duration-300"
            >
              Log in
            </button>

            <div className="flex justify-between items-center text-xs mt-2">
              <label className="flex items-center gap-1">
                <input type="checkbox" className="accent-sky-500" /> Remember me
              </label>
              <a
                href="/forgot-password"
                className="text-sky-500 hover:underline"
              >
                Forgot password?
              </a>
            </div>
          </form>

          <div className="mt-5 text-center">
            <p className="text-gray-500 mb-2 text-sm">Or log in with</p>
            <div className="flex justify-center gap-3">
              <button className="border border-gray-300 p-2 rounded-md hover:bg-gray-50">
                <FcGoogle size={18} />
              </button>
              <button className="border border-gray-300 p-2 rounded-md hover:bg-gray-50 text-blue-600">
                <FaFacebook size={18} />
              </button>
              <button className="border border-gray-300 p-2 rounded-md hover:bg-gray-50 text-gray-800">
                <FaApple size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}
