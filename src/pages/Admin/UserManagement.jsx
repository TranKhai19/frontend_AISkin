import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Calendar, Droplet, FileText } from "lucide-react";

const SAMPLE_USERS = Array.from({ length: 10 }).map((_, i) => ({
    id: 1249000 + i,
    name: ["Linh", "Minh", "Nhi", "Quốc", "Phúc", "Hà"][i % 6] + " " + (i + 1),
    email: `user${i + 1}@example.com`,
    phone: `09${(10000000 + i).toString().slice(1)}`,
    skinType: ["Normal", "Oily", "Dry", "Combination"][i % 4],
    dob: new Date(1995 + (i % 5), i % 12, (i % 27) + 1).toISOString().split("T")[0],
    address: ["Đà Nẵng", "Hà Nội", "TP.HCM", "Huế"][i % 4],
    joined: new Date(2024, i % 12, (i % 27) + 1).toISOString().split("T")[0],
    status: i % 7 === 0 ? "Inactive" : "Active",
    avatar: "",
    medicalRecord: {
        condition: ["Viêm da", "Da nhờn", "Mụn viêm", "Da khô", "Không vấn đề"][i % 5],
        diagnosis: ["Điều trị nhẹ", "Cần theo dõi", "Đang điều trị", "Ổn định"][i % 4],
        notes: "Bệnh nhân cần duy trì chăm sóc da, tránh thức khuya và sử dụng kem dưỡng phù hợp.",
    },
}));

export default function UserManagement() {
    const [users, setUsers] = useState(SAMPLE_USERS);
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [editingUser, setEditingUser] = useState(null);
    const [showEdit, setShowEdit] = useState(false);
    const [viewUser, setViewUser] = useState(null);
    const [showView, setShowView] = useState(false);

    const filtered = useMemo(() => {
        let list = [...users];
        if (query.trim()) {
            const q = query.toLowerCase();
            list = list.filter(
                (u) =>
                    u.name.toLowerCase().includes(q) ||
                    u.email.toLowerCase().includes(q) ||
                    String(u.id).includes(q) ||
                    u.phone.includes(q)
            );
        }
        if (statusFilter !== "All") list = list.filter((u) => u.status === statusFilter);
        return list;
    }, [users, query, statusFilter]);

    const handleEdit = (u) => {
        setEditingUser({ ...u });
        setShowEdit(true);
    };

    const handleSave = () => {
        setUsers(users.map((u) => (u.id === editingUser.id ? editingUser : u)));
        setShowEdit(false);
    };

    const handleDelete = (id) => {
        if (window.confirm("Bạn có chắc muốn xóa người dùng này không?"))
            setUsers(users.filter((u) => u.id !== id));
    };

    const handleView = (u) => {
        setViewUser(u);
        setShowView(true);
    };

    return (
        <motion.div
            className="p-6 space-y-6"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-2xl font-semibold text-gray-700 mb-4">User Management</h1>

            {/* Filter & Search */}
            <div className="bg-white p-4 rounded shadow flex flex-wrap items-center gap-3">
                <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="🔍 Search by ID / name / email / phone"
                    className="w-full sm:w-1/3 px-3 py-2 border rounded focus:ring-2 focus:ring-blue-300"
                />
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 border rounded text-gray-600"
                >
                    <option value="All">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead className="bg-blue-50 text-gray-700">
                        <tr>
                            {["ID", "Name", "Email", "Phone", "Address", "DOB", "Status", "Action"].map((h) => (
                                <th key={h} className="px-4 py-3 text-left font-medium">
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((u) => (
                            <motion.tr
                                key={u.id}
                                whileHover={{ scale: 1.01, backgroundColor: "rgba(59,130,246,0.05)" }}
                                transition={{ type: "spring", stiffness: 120 }}
                                className="border-t"
                            >
                                <td className="px-4 py-3">{u.id}</td>
                                <td className="px-4 py-3 flex items-center gap-3">
                                    <img
                                        src={
                                            u.avatar ||
                                            `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=random`
                                        }
                                        alt="avatar"
                                        className="w-9 h-9 rounded-full shadow object-cover"
                                    />
                                    <span>{u.name}</span>
                                </td>
                                <td className="px-4 py-3">{u.email}</td>
                                <td className="px-4 py-3">{u.phone}</td>
                                <td className="px-4 py-3">{u.address}</td>
                                <td className="px-4 py-3">{u.dob}</td>
                                <td className="px-4 py-3">
                                    <span
                                        className={`px-2 py-1 rounded text-xs ${u.status === "Active"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {u.status}
                                    </span>
                                </td>
                                <td className="px-4 py-3 flex gap-2 text-lg">
                                    <button onClick={() => handleView(u)} className="hover:text-blue-600">👁️</button>
                                    <button onClick={() => handleEdit(u)} className="hover:text-yellow-500">✏️</button>
                                    <button onClick={() => handleDelete(u.id)} className="hover:text-red-600">🗑️</button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* View Modal */}
            <AnimatePresence>
                {showView && viewUser && (
                    <>
                        <motion.div
                            className="fixed inset-0 bg-black/40 z-40"
                            onClick={() => setShowView(false)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                        <motion.div
                            className="fixed inset-0 z-50 flex justify-center items-center"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                        >
                            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                                <h2 className="text-xl font-semibold mb-4 text-gray-700">👤 User Details</h2>
                                <div className="flex flex-col items-center mb-4">
                                    <img
                                        src={
                                            viewUser.avatar ||
                                            `https://ui-avatars.com/api/?name=${encodeURIComponent(viewUser.name)}&background=random`
                                        }
                                        alt="avatar"
                                        className="w-24 h-24 rounded-full shadow mb-3"
                                    />
                                    <h3 className="text-lg font-semibold">{viewUser.name}</h3>
                                    <span
                                        className={`text-sm ${viewUser.status === "Active"
                                                ? "text-green-600"
                                                : "text-red-500"
                                            }`}
                                    >
                                        {viewUser.status}
                                    </span>
                                </div>
                                <div className="space-y-2 text-gray-700 mb-4">
                                    <Info icon={<Mail size={16} />} label="Email" value={viewUser.email} />
                                    <Info icon={<Phone size={16} />} label="Phone" value={viewUser.phone} />
                                    <Info icon={<MapPin size={16} />} label="Address" value={viewUser.address} />
                                    <Info icon={<Calendar size={16} />} label="Date of Birth" value={viewUser.dob} />
                                    <Info icon={<Droplet size={16} />} label="Skin Type" value={viewUser.skinType} />
                                </div>
                                <div className="mt-4 border-t pt-4">
                                    <h3 className="text-lg font-semibold mb-2 text-gray-700 flex items-center gap-2">
                                        <FileText size={18} /> Medical Record
                                    </h3>
                                    <p><b>Condition:</b> {viewUser.medicalRecord.condition}</p>
                                    <p><b>Diagnosis:</b> {viewUser.medicalRecord.diagnosis}</p>
                                    <p><b>Notes:</b> {viewUser.medicalRecord.notes}</p>
                                </div>
                                <div className="flex justify-end mt-5">
                                    <button
                                        onClick={() => setShowView(false)}
                                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Edit Modal */}
            <AnimatePresence>
                {showEdit && editingUser && (
                    <>
                        <motion.div
                            className="fixed inset-0 bg-black/40 z-40"
                            onClick={() => setShowEdit(false)}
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
                            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md overflow-y-auto max-h-[90vh]">
                                <h2 className="text-xl font-semibold mb-4 text-gray-700">✏️ Edit User</h2>

                                {/* Upload avatar */}
                                <label className="block text-sm font-medium mb-2 text-gray-600">Avatar</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            const reader = new FileReader();
                                            reader.onloadend = () =>
                                                setEditingUser({ ...editingUser, avatar: reader.result });
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                    className="mb-3"
                                />
                                {editingUser.avatar && (
                                    <img
                                        src={editingUser.avatar}
                                        alt="preview"
                                        className="w-24 h-24 rounded-full object-cover mb-3"
                                    />
                                )}

                                <FormInput label="Name" value={editingUser.name} onChange={(v) => setEditingUser({ ...editingUser, name: v })} />
                                <FormInput label="Email" value={editingUser.email} onChange={(v) => setEditingUser({ ...editingUser, email: v })} />
                                <FormInput label="Phone" value={editingUser.phone} onChange={(v) => setEditingUser({ ...editingUser, phone: v })} />
                                <FormInput label="Address" value={editingUser.address} onChange={(v) => setEditingUser({ ...editingUser, address: v })} />
                                <FormInput label="Date of Birth" type="date" value={editingUser.dob} onChange={(v) => setEditingUser({ ...editingUser, dob: v })} />

                                <label className="block text-sm mb-2 mt-3">Medical Condition</label>
                                <textarea
                                    className="w-full border rounded px-3 py-2 mb-2"
                                    value={editingUser.medicalRecord.condition}
                                    onChange={(e) =>
                                        setEditingUser({
                                            ...editingUser,
                                            medicalRecord: { ...editingUser.medicalRecord, condition: e.target.value },
                                        })
                                    }
                                />
                                <label className="block text-sm mb-2">Diagnosis</label>
                                <input
                                    className="w-full border rounded px-3 py-2 mb-2"
                                    value={editingUser.medicalRecord.diagnosis}
                                    onChange={(e) =>
                                        setEditingUser({
                                            ...editingUser,
                                            medicalRecord: { ...editingUser.medicalRecord, diagnosis: e.target.value },
                                        })
                                    }
                                />
                                <label className="block text-sm mb-2">Notes</label>
                                <textarea
                                    className="w-full border rounded px-3 py-2 mb-3"
                                    value={editingUser.medicalRecord.notes}
                                    onChange={(e) =>
                                        setEditingUser({
                                            ...editingUser,
                                            medicalRecord: { ...editingUser.medicalRecord, notes: e.target.value },
                                        })
                                    }
                                />

                                <label className="block text-sm mb-2">Status</label>
                                <select
                                    className="w-full border rounded px-3 py-2 mb-3"
                                    value={editingUser.status}
                                    onChange={(e) => setEditingUser({ ...editingUser, status: e.target.value })}
                                >
                                    <option>Active</option>
                                    <option>Inactive</option>
                                </select>

                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        onClick={() => setShowEdit(false)}
                                        className="px-4 py-2 border rounded hover:bg-gray-100"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                    >
                                        Save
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

function Info({ icon, label, value }) {
    return (
        <div className="flex items-center gap-2">
            <div className="text-blue-500">{icon}</div>
            <span className="font-medium">{label}:</span>
            <span className="text-gray-600">{value}</span>
        </div>
    );
}

function FormInput({ label, type = "text", value, onChange }) {
    return (
        <div className="mb-3">
            <label className="block text-sm mb-1 text-gray-600">{label}</label>
            <input
                type={type}
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none transition"
            />
        </div>
    );
}
