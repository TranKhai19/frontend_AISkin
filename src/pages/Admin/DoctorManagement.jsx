// src/pages/Admin/DoctorManagement.jsx
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Eye, Edit, Trash2, PlusCircle, Upload } from "lucide-react";

const SAMPLE_DOCTORS = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  name: ["Dr. Linh", "Dr. An", "Dr. Minh", "Dr. Hà", "Dr. Phúc"][i % 5],
  email: `doctor${i + 1}@aiskin.com`,
  specialty: ["Da liễu tổng quát", "Mụn & Sẹo", "Dưỡng da", "Trẻ hóa da"][i % 4],
  birthYear: 1985 + i,
  location: ["Đà Nẵng", "TP.HCM", "Hà Nội"][i % 3],
  experience: 5 + i,
  cases: 25 + i * 3,
  rating: (4 + (i % 5) * 0.2).toFixed(1),
  status: i % 2 === 0 ? "Online" : "Offline",
  avatar: `https://randomuser.me/api/portraits/${i % 2 ? "men" : "women"}/${i + 20}.jpg`,
  bio: "Bác sĩ da liễu với hơn 10 năm kinh nghiệm trong điều trị mụn và lão hóa da.",
}));

export default function DoctorManagement() {
  const [doctors, setDoctors] = useState(SAMPLE_DOCTORS);

  const [filter, setFilter] = useState({ specialty: "All", status: "All", rating: "All" });
  const [selected, setSelected] = useState(null);

  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const [newDoctor, setNewDoctor] = useState({
    name: "",
    email: "",
    specialty: "",
    birthYear: "",
    location: "",
    experience: "",
    rating: "4.0",
    status: "Online",
    avatar: "",
    bio: "",
  });

  // Filtered list (rename to avoid duplicate names)
  const filteredDoctors = useMemo(() => {
    return doctors.filter((d) => {
      const bySpecialty = filter.specialty === "All" || d.specialty === filter.specialty;
      const byStatus = filter.status === "All" || d.status === filter.status;
      const byRating = filter.rating === "All" || parseFloat(d.rating) >= parseFloat(filter.rating);
      return bySpecialty && byStatus && byRating;
    });
  }, [doctors, filter]);

  // Stats per specialty
  const specialtyStats = useMemo(() => {
    const map = {};
    doctors.forEach((d) => (map[d.specialty] = (map[d.specialty] || 0) + 1));
    return Object.entries(map).map(([specialty, count]) => ({ specialty, count }));
  }, [doctors]);

  // Top doctor suggestion by rating
  const topDoctor = useMemo(() => {
    return [...doctors].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))[0] || doctors[0];
  }, [doctors]);

  // Utility: show toast
  const showToast = (message, type = "success", ms = 3000) => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type }), ms);
  };

  // Avatar upload helper that supports both newDoctor and selected edit
  const handleAvatarUpload = (file, target = "new") => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      if (target === "new") {
        setNewDoctor((prev) => ({ ...prev, avatar: dataUrl }));
      } else if (target === "selected") {
        setSelected((prev) => (prev ? { ...prev, avatar: dataUrl } : prev));
      }
    };
    reader.readAsDataURL(file);
  };

  // Add new doctor
  const handleAddDoctor = () => {
    if (!newDoctor.name || !newDoctor.specialty) {
      showToast("❌ Vui lòng nhập đầy đủ thông tin!", "error");
      return;
    }
    setDoctors((prev) => [...prev, { ...newDoctor, id: Date.now() }]);
    setShowAddModal(false);
    // reset
    setNewDoctor({
      name: "",
      email: "",
      specialty: "",
      birthYear: "",
      location: "",
      experience: "",
      rating: "4.0",
      status: "Online",
      avatar: "",
      bio: "",
    });
    showToast("✅ Thêm bác sĩ thành công!", "success");
  };

  // Save edit
  const handleSaveEdit = () => {
    if (!selected) return;
    setDoctors((prev) => prev.map((d) => (d.id === selected.id ? selected : d)));
    setShowEditModal(false);
    showToast("✅ Cập nhật thông tin thành công!", "success");
  };

  // Delete
  const handleDelete = (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa bác sĩ này không?")) return;
    setDoctors((prev) => prev.filter((d) => d.id !== id));
    showToast("🗑️ Xóa bác sĩ thành công!", "success");
  };

  return (
    <motion.div className="p-6 space-y-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">👩‍⚕️ Doctor Management</h1>
          <p className="text-gray-500 text-sm">Quản lý bác sĩ và chuyên khoa da liễu</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          <PlusCircle size={18} /> Thêm bác sĩ
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded shadow flex flex-wrap gap-3 items-center">
        <select
          value={filter.specialty}
          onChange={(e) => setFilter((s) => ({ ...s, specialty: e.target.value }))}
          className="border p-2 rounded"
        >
          <option value="All">Tất cả chuyên khoa</option>
          <option>Da liễu tổng quát</option>
          <option>Mụn & Sẹo</option>
          <option>Dưỡng da</option>
          <option>Trẻ hóa da</option>
        </select>

        <select
          value={filter.status}
          onChange={(e) => setFilter((s) => ({ ...s, status: e.target.value }))}
          className="border p-2 rounded"
        >
          <option value="All">Tất cả trạng thái</option>
          <option>Online</option>
          <option>Offline</option>
        </select>

        <select
          value={filter.rating}
          onChange={(e) => setFilter((s) => ({ ...s, rating: e.target.value }))}
          className="border p-2 rounded"
        >
          <option value="All">Mức đánh giá</option>
          <option value="4.0">Trên 4.0 ⭐</option>
          <option value="4.5">Trên 4.5 ⭐</option>
        </select>
      </div>

      {/* Stats */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-medium mb-2">📊 Số lượng bác sĩ theo chuyên khoa</h3>
        <div style={{ width: "100%", height: 250 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={specialtyStats}>
              <XAxis dataKey="specialty" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Suggestion */}
      {topDoctor && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-100 p-4 rounded flex items-center gap-4">
          <img src={topDoctor.avatar} alt={topDoctor.name} className="w-16 h-16 rounded-full border shadow" />
          <div>
            <h3 className="font-semibold text-gray-700">🧠 Gợi ý AI: Bác sĩ có hiệu suất cao nhất tuần</h3>
            <p>
              <strong>{topDoctor.name}</strong> ({topDoctor.specialty}) — Rating: ⭐ {topDoctor.rating}
            </p>
          </div>
        </div>
      )}

      {/* Doctor table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-blue-50">
            <tr>
              {["Ảnh", "Tên", "Email", "Chuyên khoa", "Ca khám", "Rating", "Trạng thái", "Hành động"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-sm font-semibold text-gray-600">
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredDoctors.map((d) => (
              <tr key={d.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3">
                  <img src={d.avatar} alt={d.name} className="w-10 h-10 rounded-full" />
                </td>
                <td className="px-4 py-3">{d.name}</td>
                <td className="px-4 py-3">{d.email}</td>
                <td className="px-4 py-3">{d.specialty}</td>
                <td className="px-4 py-3">{d.cases}</td>
                <td className="px-4 py-3">⭐ {d.rating}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${d.status === "Online" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"}`}
                  >
                    {d.status}
                  </span>
                </td>
                <td className="px-4 py-3 flex gap-2">
                  <button
                    onClick={() => {
                      setSelected(d);
                      setShowViewModal(true);
                    }}
                    className="hover:text-blue-600"
                    title="Xem chi tiết"
                  >
                    <Eye size={16} />
                  </button>

                  <button
                    onClick={() => {
                      setSelected(d);
                      setShowEditModal(true);
                    }}
                    className="hover:text-yellow-500"
                    title="Chỉnh sửa"
                  >
                    <Edit size={16} />
                  </button>

                  <button onClick={() => handleDelete(d.id)} className="hover:text-red-600" title="Xóa">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Modal */}
      <AnimatePresence>
        {showViewModal && selected && (
          <>
            <motion.div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowViewModal(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div className="fixed inset-0 flex justify-center items-center z-50" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}>
              <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
                <h2 className="text-lg font-semibold mb-3">🩺 Thông tin bác sĩ</h2>
                <div className="flex items-center gap-4 mb-4">
                  <img src={selected.avatar} alt={selected.name} className="w-24 h-24 rounded-full border shadow" />
                  <div>
                    <h3 className="text-xl font-semibold">{selected.name}</h3>
                    <p className="text-gray-600">{selected.specialty}</p>
                    <p className="text-sm text-gray-500">Email: {selected.email}</p>
                  </div>
                </div>

                <p><strong>Năm sinh:</strong> {selected.birthYear}</p>
                <p><strong>Nơi công tác:</strong> {selected.location}</p>
                <p><strong>Kinh nghiệm:</strong> {selected.experience} năm</p>
                <p><strong>Rating:</strong> ⭐ {selected.rating}</p>
                <p className="mt-2 text-gray-700"><strong>Tiểu sử:</strong> {selected.bio}</p>

                <div className="flex justify-end mt-4">
                  <button onClick={() => setShowViewModal(false)} className="px-4 py-2 bg-blue-600 text-white rounded">Đóng</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {showEditModal && selected && (
          <>
            <motion.div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowEditModal(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div className="fixed inset-0 flex justify-center items-center z-50" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}>
              <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg max-h-[90vh] overflow-auto">
                <h2 className="text-lg font-semibold mb-4">✏️ Chỉnh sửa thông tin bác sĩ</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 flex flex-col items-center">
                    <label className="w-28 h-28 bg-gray-100 border flex items-center justify-center rounded-full cursor-pointer">
                      {selected.avatar ? (
                        <img src={selected.avatar} alt="avatar" className="w-28 h-28 rounded-full object-cover" />
                      ) : (
                        <Upload className="text-gray-400" size={24} />
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleAvatarUpload(e.target.files?.[0], "selected")}
                      />
                    </label>
                  </div>

                  <input type="text" placeholder="Tên bác sĩ" value={selected.name} onChange={(e) => setSelected({ ...selected, name: e.target.value })} className="border p-2 rounded col-span-2" />
                  <input type="email" placeholder="Email" value={selected.email} onChange={(e) => setSelected({ ...selected, email: e.target.value })} className="border p-2 rounded col-span-2" />
                  <select value={selected.specialty} onChange={(e) => setSelected({ ...selected, specialty: e.target.value })} className="border p-2 rounded col-span-2">
                    <option>Da liễu tổng quát</option>
                    <option>Mụn & Sẹo</option>
                    <option>Dưỡng da</option>
                    <option>Trẻ hóa da</option>
                  </select>

                  <input type="number" placeholder="Năm sinh" value={selected.birthYear} onChange={(e) => setSelected({ ...selected, birthYear: e.target.value })} className="border p-2 rounded" />
                  <input type="text" placeholder="Nơi công tác" value={selected.location} onChange={(e) => setSelected({ ...selected, location: e.target.value })} className="border p-2 rounded" />
                  <input type="number" placeholder="Kinh nghiệm (năm)" value={selected.experience} onChange={(e) => setSelected({ ...selected, experience: e.target.value })} className="border p-2 rounded col-span-2" />
                  <textarea placeholder="Tiểu sử / mô tả" value={selected.bio} onChange={(e) => setSelected({ ...selected, bio: e.target.value })} className="border p-2 rounded col-span-2" />
                </div>

                <div className="flex justify-end gap-3 mt-5">
                  <button onClick={() => setShowEditModal(false)} className="px-4 py-2 border rounded">Hủy</button>
                  <button onClick={handleSaveEdit} className="px-4 py-2 bg-blue-600 text-white rounded">Lưu</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <>
            <motion.div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowAddModal(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div className="fixed inset-0 flex justify-center items-center z-50" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}>
              <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg max-h-[90vh] overflow-auto">
                <h2 className="text-lg font-semibold mb-4">🩺 Thêm bác sĩ mới</h2>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 flex flex-col items-center">
                    <label className="w-28 h-28 bg-gray-100 border flex items-center justify-center rounded-full cursor-pointer">
                      {newDoctor.avatar ? (
                        <img src={newDoctor.avatar} alt="avatar" className="w-28 h-28 rounded-full object-cover" />
                      ) : (
                        <Upload className="text-gray-400" size={24} />
                      )}
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleAvatarUpload(e.target.files?.[0], "new")} />
                    </label>
                    <small className="text-gray-500 mt-1">Tải ảnh đại diện</small>
                  </div>

                  <input type="text" placeholder="Tên bác sĩ" value={newDoctor.name} onChange={(e) => setNewDoctor((p) => ({ ...p, name: e.target.value }))} className="border p-2 rounded col-span-2" />
                  <input type="email" placeholder="Email" value={newDoctor.email} onChange={(e) => setNewDoctor((p) => ({ ...p, email: e.target.value }))} className="border p-2 rounded col-span-2" />
                  <select value={newDoctor.specialty} onChange={(e) => setNewDoctor((p) => ({ ...p, specialty: e.target.value }))} className="border p-2 rounded col-span-2">
                    <option value="">Chọn chuyên khoa</option>
                    <option>Da liễu tổng quát</option>
                    <option>Mụn & Sẹo</option>
                    <option>Dưỡng da</option>
                    <option>Trẻ hóa da</option>
                  </select>

                  <input type="number" placeholder="Năm sinh" value={newDoctor.birthYear} onChange={(e) => setNewDoctor((p) => ({ ...p, birthYear: e.target.value }))} className="border p-2 rounded" />
                  <input type="text" placeholder="Nơi công tác" value={newDoctor.location} onChange={(e) => setNewDoctor((p) => ({ ...p, location: e.target.value }))} className="border p-2 rounded" />
                  <input type="number" placeholder="Kinh nghiệm (năm)" value={newDoctor.experience} onChange={(e) => setNewDoctor((p) => ({ ...p, experience: e.target.value }))} className="border p-2 rounded col-span-2" />
                  <textarea placeholder="Tiểu sử / mô tả" value={newDoctor.bio} onChange={(e) => setNewDoctor((p) => ({ ...p, bio: e.target.value }))} className="border p-2 rounded col-span-2" />
                </div>

                <div className="flex justify-end gap-3 mt-5">
                  <button onClick={() => setShowAddModal(false)} className="px-4 py-2 border rounded">Hủy</button>
                  <button onClick={handleAddDoctor} className="px-4 py-2 bg-blue-600 text-white rounded">Lưu</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            className={`fixed bottom-5 right-5 px-4 py-3 rounded-lg shadow-lg text-white text-sm ${toast.type === "success" ? "bg-green-600" : "bg-red-600"
              }`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.25 }}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
