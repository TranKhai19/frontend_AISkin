import { Routes, Route, useNavigate, Outlet } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import useAuth from "./store/useAuth.js";
import HomePage from "./pages/HomePage.jsx";
import Profile from "./pages/Profile/Profile.jsx";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/Admin/AdminDashboard.jsx";
import UserManagement from "./pages/Admin/UserManagement.jsx";
import StaffManagement from "./pages/Admin/StaffManagement";
import BookingManagement from "./pages/Admin/BookingManagement.jsx";
import ReportManagement from "./pages/Admin/ReportManagement.jsx";
import SystemSettings from "./pages/Admin/SystemSettings.jsx";
import DoctorManagement from "./pages/Admin/DoctorManagement.jsx";
import AIDiagnosisManagement from "./pages/Admin/AIDiagnosisManagement.jsx";



import { ForgotPassword } from "./pages/ForgotPassword/ForgotPassword.jsx";
import { SCREENS_URL } from "./constants/screens.js";
import { ResetPassword } from "./pages/ResetPassword/ResetPassword.jsx";
import CustomerManagement from "./pages/CustomerManagement/CustomerManagement.jsx";


export default function App() {
  const navigate = useNavigate();
  const { token, logout } = useAuth();

  return (
    <Routes>
      {/* Trang chủ có Header & Footer */}
      <Route
        path="/"
        element={
          <>
            <Header />
            <main className="min-h-[80vh]">
              <HomePage />
            </main>
            <Footer />
          </>
        }
      />

      {/* Các trang người dùng (có Header & Footer) */}
      <Route
        element={
          <>
            <Header />
            <main className="min-h-[80vh] px-20 py-10">
              <Outlet />
            </main>
            <Footer />
          </>
        }
      >
        <Route
          path={SCREENS_URL.CUSTOMER_DASHBOARD}
          element={<CustomerManagement />}
        />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* ✅ Trang Admin — KHÔNG có Header/Footer */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="staff" element={<StaffManagement />} />
        <Route path="booking" element={<BookingManagement />} />
        <Route path="report" element={<ReportManagement />} />
        <Route path="setting" element={<SystemSettings />} />
        <Route path="doctors" element={<DoctorManagement />} />
        <Route path="ai-diagnosis" element={<AIDiagnosisManagement />} />



      </Route>
    
      

      {/* Các trang khác */}
      <Route path={SCREENS_URL.FORGOT_PASSWORD} element={<ForgotPassword />} />
      <Route path={SCREENS_URL.RESET_PASSWORD} element={<ResetPassword />} />
      <Route path={SCREENS_URL.LOGIN} element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* 404 */}
      <Route path="*" element={<h1>Not found</h1>} />
    </Routes>
  );
}
