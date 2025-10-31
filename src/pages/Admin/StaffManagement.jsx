import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function StaffManagement() {
    const [staff, setStaff] = useState([
        {
            id: 1,
            name: "Nguyễn Văn A",
            role: "Bác sĩ da liễu",
            phone: "0905123456",
            address: "Đà Nẵng",
            dob: "1990-05-12",
            age: 35,
            status: "Active",
        },
        {
            id: 2,
            name: "Trần Thị B",
            role: "Lễ tân",
            phone: "0906123456",
            address: "Hà Nội",
            dob: "1998-09-20",
            age: 27,
            status: "Inactive",
        },
        {
            id: 3,
            name: "Lê Văn C",
            role: "Chuyên viên tư vấn",
            phone: "0907123456",
            address: "TP.HCM",
            dob: "1995-12-01",
            age: 30,
            status: "Active",
        },
    ]);

    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        role: "",
        phone: "",
        address: "",
        dob: "",
        age: "",
        status: "Active",
    });

    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");

    // Mở form thêm mới
    const openAddForm = () => {
        setIsEditing(false);
        setFormData({
            name: "",
            role: "",
            phone: "",
            address: "",
            dob: "",
            age: "",
            status: "Active",
        });
        setShowForm(true);
    };

    // Mở form chỉnh sửa
    const openEditForm = (staffItem) => {
        setIsEditing(true);
        setEditingId(staffItem.id);
        setFormData(staffItem);
        setShowForm(true);
    };

    // Tính tuổi theo DOB
    const calculateAge = (dob) => {
        if (!dob) return "";
        const today = new Date();
        const birthDate = new Date(dob);
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
        return age;
    };

    const handleDobChange = (e) => {
        const dob = e.target.value;
        const age = calculateAge(dob);
        setFormData({ ...formData, dob, age });
    };

    // Lưu thay đổi (thêm hoặc sửa)
    const handleSave = () => {
        const { name, role, phone, address, dob, age } = formData;
        if (!name || !role || !phone || !address || !dob || !age) {
            alert("⚠️ Vui lòng điền đầy đủ thông tin!");
            return;
        }

        if (isEditing) {
            setStaff((prev) =>
                prev.map((s) => (s.id === editingId ? { ...formData, id: editingId } : s))
            );
        } else {
            setStaff([...staff, { id: staff.length + 1, ...formData }]);
        }

        setShowForm(false);
        setIsEditing(false);
        setEditingId(null);
    };

    const handleDelete = (id) => {
        if (window.confirm("Bạn có chắc muốn xóa nhân viên này không?")) {
            setStaff(staff.filter((s) => s.id !== id));
        }
    };

    // Bộ lọc + tìm kiếm
    const filteredStaff = useMemo(() => {
        return staff.filter((s) => {
            const matchesSearch =
                s.name.toLowerCase().includes(search.toLowerCase()) ||
                s.phone.includes(search);
            const matchesStatus =
                filterStatus === "All" ? true : s.status === filterStatus;
            return matchesSearch && matchesStatus;
        });
    }, [staff, search, filterStatus]);

    return (
        <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <h1 className="text-2xl font-semibold text-gray-700 flex items-center gap-2">
                👥 Staff Management
            </h1>

            <div className="bg-white shadow-lg rounded-xl p-6">
                {/* Bộ lọc + tìm kiếm */}
                <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
                    <input
                        type="text"
                        placeholder="🔍 Search by name or phone..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border px-3 py-2 rounded-lg w-full sm:w-1/3 focus:ring-2 focus:ring-blue-400 outline-none"
                    />
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="border px-3 py-2 rounded-lg w-40 focus:ring-2 focus:ring-blue-400 outline-none"
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                    <button
                        onClick={openAddForm}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        + Add New Staff
                    </button>
                </div>

                {/* Bảng danh sách */}
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-blue-50 text-gray-600 uppercase text-sm">
                            <th className="p-3">ID</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Role</th>
                            <th className="p-3">Phone</th>
                            <th className="p-3">Address</th>
                            <th className="p-3">DOB</th>
                            <th className="p-3">Age</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStaff.map((s) => (
                            <tr key={s.id} className="border-t hover:bg-blue-50 transition">
                                <td className="p-3 font-medium text-gray-700">{s.id}</td>
                                <td className="p-3">{s.name}</td>
                                <td className="p-3 text-gray-600">{s.role}</td>
                                <td className="p-3">{s.phone}</td>
                                <td className="p-3">{s.address}</td>
                                <td className="p-3">{s.dob}</td>
                                <td className="p-3">{s.age}</td>
                                <td className="p-3">
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-medium ${s.status === "Active"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {s.status}
                                    </span>
                                </td>
                                <td className="p-3 flex gap-3 text-lg">
                                    <button
                                        onClick={() => openEditForm(s)}
                                        className="hover:text-blue-600"
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        onClick={() => handleDelete(s.id)}
                                        className="hover:text-red-600"
                                    >
                                        🗑️
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredStaff.length === 0 && (
                            <tr>
                                <td
                                    colSpan="9"
                                    className="p-6 text-center text-gray-500 italic"
                                >
                                    Không có nhân viên nào phù hợp.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal form */}
            <AnimatePresence>
                {showForm && (
                    <>
                        <motion.div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={() => setShowForm(false)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                        <motion.div
                            className="fixed inset-0 flex items-center justify-center z-50"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                        >
                            <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 space-y-4 relative">
                                <h2 className="text-xl font-semibold text-gray-700 mb-2">
                                    {isEditing ? "✏️ Edit Staff" : "➕ Add New Staff"}
                                </h2>

                                <InputField
                                    label="Full Name"
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({ ...formData, name: e.target.value })
                                    }
                                    placeholder="Nhập tên nhân viên"
                                />
                                <InputField
                                    label="Role"
                                    value={formData.role}
                                    onChange={(e) =>
                                        setFormData({ ...formData, role: e.target.value })
                                    }
                                    placeholder="Ví dụ: Bác sĩ, Lễ tân..."
                                />
                                <InputField
                                    label="Phone"
                                    value={formData.phone}
                                    onChange={(e) =>
                                        setFormData({ ...formData, phone: e.target.value })
                                    }
                                    placeholder="Nhập số điện thoại"
                                />
                                <InputField
                                    label="Address"
                                    value={formData.address}
                                    onChange={(e) =>
                                        setFormData({ ...formData, address: e.target.value })
                                    }
                                    placeholder="Nhập địa chỉ"
                                />
                                <div>
                                    <label className="block text-gray-600 mb-1">Date of Birth</label>
                                    <input
                                        type="date"
                                        value={formData.dob}
                                        onChange={handleDobChange}
                                        className="border px-3 py-2 rounded-lg w-full focus:ring-2 focus:ring-blue-400 outline-none"
                                    />
                                </div>
                                <InputField
                                    label="Age"
                                    type="number"
                                    value={formData.age}
                                    readOnly
                                    placeholder="Tự động tính theo ngày sinh"
                                />
                                <div>
                                    <label className="block text-gray-600 mb-1">Status</label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) =>
                                            setFormData({ ...formData, status: e.target.value })
                                        }
                                        className="border px-3 py-2 rounded-lg w-full focus:ring-2 focus:ring-blue-400 outline-none"
                                    >
                                        <option>Active</option>
                                        <option>Inactive</option>
                                    </select>
                                </div>

                                <div className="flex justify-end gap-3 mt-4">
                                    <button
                                        onClick={() => setShowForm(false)}
                                        className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                    >
                                        {isEditing ? "Update" : "Save"}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

// Component Input tái sử dụng
function InputField({ label, ...props }) {
    return (
        <div>
            <label className="block text-gray-600 mb-1">{label}</label>
            <input
                {...props}
                className="border px-3 py-2 rounded-lg w-full focus:ring-2 focus:ring-blue-400 outline-none"
            />
        </div>
    );
}
