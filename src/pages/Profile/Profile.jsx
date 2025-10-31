import { AiOutlineEdit } from "react-icons/ai";
import { IoNotificationsOutline } from "react-icons/io5";
import useProfile from "./hooks/useProfile.jsx";
import ChangePasswordModal from "./components/ChangePasswordModal.jsx";
import { getAvatarUrl } from "../../utils/getAvatarUrl";

export default function Profile() {
  const {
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
  } = useProfile();

  if (loading)
    return (
      <div className="flex justify-center items-center h-[70vh] text-gray-500">
        Loading profile...
      </div>
    );

  if (!token)
    return (
      <div className="flex justify-center items-center h-[70vh] text-gray-500">
        Please login to view your profile.
      </div>
    );

  if (!user)
    return (
      <div className="flex justify-center items-center h-[70vh] text-gray-500">
        Failed to load profile.
      </div>
    );
  const avatarUrl = getAvatarUrl(user, token);

  return (
    <div className="min-h-[80vh] bg-white flex justify-center py-10 px-8">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT COLUMN */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center border border-gray-100 hover:shadow-lg transition-all duration-300">
          <div className="relative w-28 h-28 mb-4">
            {avatarUrl && (
              <img
                src={avatarUrl}
                alt="Profile Avatar"
                className="rounded-full w-full h-full object-cover border-4 border-white shadow-md hover:shadow-lg transition-all duration-300"
              />
            )}
          </div>

          <h2 className="text-xl font-semibold text-gray-800">
            {user.name || "USER"}
          </h2>
          <p className="text-sky-600 text-sm">{user.role}</p>
          <p className="text-gray-400 text-xs mb-6">{user.email}</p>

          <button className="flex items-center gap-2 bg-sky-500 text-white px-4 py-2 rounded-full hover:bg-sky-600 transition text-sm shadow-sm hover:shadow-md">
            <AiOutlineEdit /> Edit Profile
          </button>

          <div className="w-full h-px bg-gray-100 my-6"></div>

          <ul className="w-full text-left space-y-2 text-gray-700">
            <li className="px-3 py-2 bg-blue-50 border-l-4 border-sky-500 rounded-r-lg font-medium text-sky-700">
              General
            </li>
            <li className="px-3 py-2 hover:bg-gray-50 cursor-pointer">
              Consultation History
            </li>
            <li className="px-3 py-2 hover:bg-gray-50 cursor-pointer">
              Patient Documents
            </li>
          </ul>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-2 flex flex-col justify-start space-y-6">
          {/* PERSONAL INFO */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all duration-300">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Personal Information
              </h3>
              <button className="flex items-center gap-1 text-sky-600 hover:underline text-sm">
                <AiOutlineEdit /> Edit
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-700">
              <Info label="Full Name" value={user.name || "—"} />
              <Info label="Email" value={user.email || "—"} />
              <Info label="Phone" value={user.phone || "—"} />
              <Info label="Date of Birth" value={user.dateOfBirth || "—"} />
              <Info label="Bio" value={user.bio || "—"} />
              <Info label="Role" value={user.role || "—"} />
            </div>
          </div>

          {/* PRE-EXISTING DISEASES */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all duration-300">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Pre-existing Diseases
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700">
              <div>
                <p className="text-sm text-gray-500">Speech</p>
                <p className="px-3 py-1 bg-gray-50 rounded-md inline-block mt-1 shadow-sm">
                  None
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Physical</p>
                <p className="px-3 py-1 bg-gray-50 rounded-md inline-block mt-1 shadow-sm">
                  None
                </p>
              </div>
            </div>
          </div>

          {/* GENERAL SETTINGS */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all duration-300">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              General Settings
            </h3>
            <div className="flex flex-col sm:flex-row justify-between gap-6">
              <div className="flex items-center gap-3">
                <p className="font-medium text-gray-700">Change Password</p>
                <button
                  onClick={() => setShowModal(true)}
                  className="px-3 py-1 text-sm border border-sky-500 text-sky-600 rounded-full hover:bg-sky-50 transition"
                >
                  Change
                </button>
              </div>

              <div className="flex items-center gap-3">
                <IoNotificationsOutline size={20} className="text-gray-600" />
                <p className="font-medium text-gray-700">Notifications</p>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={() => setNotifications(!notifications)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-sky-300 rounded-full peer-checked:bg-sky-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL: CHANGE PASSWORD */}
      {showModal && (
        <ChangePasswordModal
          onClose={() => setShowModal(false)}
          currentPassword={currentPassword}
          newPassword={newPassword}
          setCurrentPassword={setCurrentPassword}
          setNewPassword={setNewPassword}
          handleChangePassword={handleChangePassword}
          message={message}
        />
      )}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p
        className="font-medium text-gray-800 truncate max-w-[180px]" 
        title={value} 
      >
        {value}
      </p>
    </div>
  );
}
