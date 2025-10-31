import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import AdminDashboard from './pages/Admin/AdminDashboard.jsx'
import UserManagement from "./pages/Admin/UserManagement.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import StaffManagement from "./pages/Admin/StaffManagement.jsx";
import DoctorManagement from "./pages/Admin/DoctorManagement.jsx";
import Booking from "./pages/Admin/BookingManagement.jsx";
import ReportManagement from "./pages/Admin/ReportManagement.jsx";
import SystemSettings from "./pages/Admin/SystemSettings.jsx";

import "./styles/index.css";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)