import { useState } from "react";
import api from "../services/api";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaApple } from "react-icons/fa";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

const handleRegister = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Mật khẩu không khớp!");
    return;
  }
  try {
    await api.post("/auth/register", { email, phone, password, role: "USER" });
    alert("Đăng ký thành công! Vui lòng đăng nhập.");
    window.location.href = "/login"; 
  } catch (err) {
    alert(err.response?.data?.message || "Đăng ký thất bại.");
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

        <div className="flex flex-col justify-center items-center w-full h-full bg-white px-8 -translate-x-4">
          <div className="max-w-[270px] w-full">
            <div className="flex items-center justify-center mb-3">
              <img
                src="/img/logo.png"
                alt="AISkin"
                className="h-10 w-auto object-contain"
              />
            </div>

            <h2 className="text-xl font-bold mb-1 text-center">Hey there</h2>
            <p className="text-gray-500 mb-5 text-sm text-center">
              Already know AISkin?{" "}
              <a href="/login" className="text-sky-500 hover:underline">
                Log in
              </a>
            </p>

            <form onSubmit={handleRegister} className="space-y-2">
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
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+84 123456789"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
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

              <div>
                <label className="block text-gray-600 text-sm mb-1">
                  Confirm password
                </label>
                <input
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-sky-400 outline-none"
                />
              </div>

              {message && (
                <p
                  className={`text-xs text-center ${
                    message.includes("✅") ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-sky-500 text-white py-2 rounded-md font-medium text-sm hover:bg-sky-600 transition duration-300"
              >
                Sign Up
              </button>
            </form>

            <div className="mt-5 text-center">
              <p className="text-gray-500 mb-2 text-sm">Or sign up with</p>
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
