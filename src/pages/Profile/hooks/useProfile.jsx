import { useState, useEffect } from "react";
import useAuth from "../../../store/useAuth";

export default function useProfile() {
  const { user, token, fetchUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (token && !user) {
      setLoading(true);
      fetchUser().finally(() => setLoading(false));
    }
  }, [token]);

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (!token) {
      setMessage("You must be logged in to change password");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/change-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currentPassword,
            newPassword,
          }),
        }
      );

      const data = await res.json();
      console.log("API response:", res.status, data);

      if (res.ok) {
        setMessage("Password changed successfully!");
        setCurrentPassword("");
        setNewPassword("");
        setTimeout(() => setShowModal(false), 1500);
      } else {
        setMessage(data.message || "Failed to change password");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setMessage("Failed to change password");
    }
  };

  return {
    user,
    token,
    loading,
    notifications,
    setNotifications,
    showModal,
    setShowModal,
    currentPassword,
    newPassword,
    setCurrentPassword,
    setNewPassword,
    handleChangePassword,
    message,
  };
}
