import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { FaBell } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import useAuth from "../store/useAuth";
import { getAvatarUrl } from "../utils/getAvatarUrl";

export default function Header() {
  const location = useLocation();
  const { token, user, logout } = useAuth(); 
  const [language, setLanguage] = useState("EN");

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "AI Skin", path: "/ai-skin" },
    { name: "Booking", path: "/booking" },
    { name: "Product", path: "/product" },
    { name: "Contact", path: "/contact" },
  ];
  const avatarUrl = getAvatarUrl(user, token);

  return (
    <header className="bg-gradient-to-r from-white to-blue-50 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-6">
        {/* Logo */}
        <div className="w-44 h-12 flex items-center space-x-2">
          <img
            src="/img/logo.png"
            alt="AI Skin Logo"
            className="h-12 w-auto object-contain"
            style={{ maxHeight: "48px" }}
          />
          <span className="text-xl font-semibold text-sky-600"></span>
        </div>

        {/* Navigation Menu */}
        <nav className="flex space-x-8 font-medium">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-1 transition-all duration-300 ${
                  isActive
                    ? "border border-sky-500 text-sky-500 rounded-full"
                    : "text-gray-600 hover:text-sky-500"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/*Right Section */}
        <div className="flex items-center space-x-4">
          {!token ? (
            // Khi chưa đăng nhập
            <>
              <Link
                to="/register"
                className="px-5 py-2 border border-sky-500 text-sky-500 rounded-full hover:bg-sky-50 transition"
              >
                Register
              </Link>
              <Link
                to="/login"
                className="px-5 py-2 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition"
              >
                Login
              </Link>
            </>
          ) : (
            // Khi đã đăng nhập
            <>
              {/* Ngôn ngữ */}
              <div className="flex items-center text-gray-600 cursor-pointer hover:text-sky-500">
                <span>{language}</span>
                <IoIosArrowDown className="ml-1 text-sm" />
              </div>

              {/* Chuông thông báo */}
              <div className="relative cursor-pointer text-gray-600 hover:text-sky-500">
                <FaBell size={18} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </div>

              {/* Avatar + Tên người dùng */}
              <Link
                to="/profile"
                className="flex items-center space-x-2 cursor-pointer hover:text-sky-500 transition"
              >
                {avatarUrl && (
                  <img
                    src={avatarUrl}
                    alt="User Avatar"
                    className="w-8 h-8 rounded-full object-cover border border-gray-200"
                  />
                )}
                <span className="text-gray-700 font-medium">
                  {user?.name || "User"}
                </span>
              </Link>

              {/* Logout nhỏ gọn */}
              <button
                onClick={logout}
                className="text-sm text-gray-500 hover:text-red-500 ml-1"
              >
                (Logout)
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
