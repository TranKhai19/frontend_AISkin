import React from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    ClipboardList,
    Calendar,
    BarChart3,
    Settings,
    LogOut,
    Stethoscope,
    AlertCircle
} from "lucide-react";

export default function AdminLayout() {
    const menuItems = [
        { name: "Dashboard", icon: <LayoutDashboard size={18} />, path: "/admin/dashboard" },
        { name: "User management", icon: <Users size={18} />, path: "/admin/users" },
        { name: "Staff management", icon: <ClipboardList size={18} />, path: "/admin/staff" },
        { name: "Doctor management", icon: <Stethoscope size={18} />, path: "/admin/doctors" }, 
        { name: "AI Diagnosis", icon: <AlertCircle size={18} />, path: "/admin/ai-diagnosis" },

        { name: "Booking", icon: <Calendar size={18} />, path: "/admin/booking" },
        { name: "Report", icon: <BarChart3 size={18} />, path: "/admin/report" },
        { name: "Setting", icon: <Settings size={18} />, path: "/admin/setting" },
    ];

    return (
        <div className="flex bg-gray-100 min-h-screen">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md flex flex-col">
                {/* Logo */}
                <div className="flex items-center justify-center px-5 py-6 border-b bg-white">
                    <Link to="/admin/dashboard" className="flex items-center gap-3">
                        <img
                            src="public/images/logo.png"
                            alt="AISkin Logo"
                            className="w-10 h-10 object-cover bg-blue-100 rounded-lg p-1 mr-3"
                        />
                        <h1 className="text-2xl font-semibold text-blue-600">AISkin</h1>
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex flex-col gap-2 mt-6 px-4 text-gray-600">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-2 rounded-lg transition ${isActive
                                    ? "bg-blue-100 text-blue-600 font-semibold"
                                    : "hover:bg-gray-100 text-gray-600"
                                }`
                            }
                        >
                            {item.icon}
                            {item.name}
                        </NavLink>
                    ))}

                    <div className="border-t my-3"></div>

                    <button className="flex items-center gap-3 px-4 py-2 mt-2 text-gray-500 hover:text-red-500 transition">
                        <LogOut size={18} /> Logout
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col bg-gray-100">
                {/* Header */}
                <header className="flex items-center justify-between bg-blue-100 px-10 py-4 shadow">
                    <div className="flex items-center gap-3">
                        <button className="text-blue-600 text-xl">☰</button>
                        <input
                            type="text"
                            placeholder="Search"
                            className="px-3 py-1 rounded-md border focus:ring-2 focus:ring-blue-300 outline-none"
                        />
                    </div>
                    <div className="flex it
                    ems-center gap-4 text-gray-700">
                        <span>🔔</span>
                        <span>
                            Welcome, <b>Admin</b>
                        </span>
                        <span>👤</span>
                    </div>
                </header>

                {/* Main Outlet (hiển thị các trang con như Dashboard, UserManagement, ...) */}
                <div className="flex-1 p-6">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
