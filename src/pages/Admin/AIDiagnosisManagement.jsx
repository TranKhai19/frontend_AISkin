import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
    Eye,
    CheckCircle,
    Trash2,
    Edit,
    Info,
    AlertCircle,
    ActivitySquare,
} from "lucide-react";

const SAMPLE_DIAGNOSIS = Array.from({ length: 10 }).map((_, i) => ({
    id: 1000 + i,
    patientId: `BN-${1200 + i}`,
    image: `https://source.unsplash.com/300x200/?skin,dermatology,${i}`,
    date: `2025-10-${10 + i}`,
    result: ["Viêm da cơ địa", "Mụn viêm", "Da nhờn", "Lão hóa sớm"][i % 4],
    accuracy: 85 + (i % 5) * 3,
    confirmed: i % 3 === 0 ? "Chờ xác nhận" : "Đã xác nhận",
    notes: "AI phát hiện dấu hiệu nhẹ, cần theo dõi thêm.",
}));

const ACCURACY_HISTORY = Array.from({ length: 10 }).map((_, i) => ({
    date: `T${i + 1}`,
    accuracy: 85 + Math.round(Math.random() * 10),
}));

export default function AIDiagnosisManagement() {
    const [records, setRecords] = useState(SAMPLE_DIAGNOSIS);
    const [filter, setFilter] = useState({ accuracy: "All", confirmed: "All" });
    const [selected, setSelected] = useState(null);
    const [showImage, setShowImage] = useState(false);

    const filtered = useMemo(() => {
        return records.filter((r) => {
            const byAcc =
                filter.accuracy === "All" ||
                (filter.accuracy === "90" ? r.accuracy >= 90 : r.accuracy < 90);
            const byStatus = filter.confirmed === "All" || r.confirmed === filter.confirmed;
            return byAcc && byStatus;
        });
    }, [records, filter]);

    const handleConfirm = (id) => {
        setRecords((prev) =>
            prev.map((r) =>
                r.id === id ? { ...r, confirmed: "Đã xác nhận" } : r
            )
        );
    };

    const handleDelete = (id) => {
        if (window.confirm("Bạn có chắc muốn xóa kết quả này không?")) {
            setRecords(records.filter((r) => r.id !== id));
        }
    };

    const handleEditNote = (id) => {
        const note = prompt("Nhập ghi chú mới:");
        if (note) {
            setRecords((prev) =>
                prev.map((r) => (r.id === id ? { ...r, notes: note } : r))
            );
        }
    };

    return (
        <motion.div
            className="p-6 space-y-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
        >
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-800">
                        🧠 AI Diagnosis Management
                    </h1>
                    <p className="text-gray-500 text-sm">
                        Quản lý kết quả chẩn đoán AI và xác nhận của bác sĩ
                    </p>
                </div>
            </div>

            {/* Bộ lọc */}
            <div className="bg-white p-4 rounded shadow flex flex-wrap gap-3 items-center">
                <select
                    value={filter.accuracy}
                    onChange={(e) => setFilter({ ...filter, accuracy: e.target.value })}
                    className="border p-2 rounded"
                >
                    <option value="All">Tất cả độ chính xác</option>
                    <option value="90">Trên 90%</option>
                    <option value="below90">Dưới 90%</option>
                </select>
                <select
                    value={filter.confirmed}
                    onChange={(e) => setFilter({ ...filter, confirmed: e.target.value })}
                    className="border p-2 rounded"
                >
                    <option value="All">Tất cả trạng thái</option>
                    <option>Đã xác nhận</option>
                    <option>Chờ xác nhận</option>
                </select>
            </div>

            {/* Biểu đồ Accuracy */}
            <div className="bg-white p-5 rounded shadow">
                <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                    <ActivitySquare size={18} className="text-blue-500" />
                    AI Accuracy Over Time
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={ACCURACY_HISTORY}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis domain={[80, 100]} />
                        <Tooltip />
                        <Line type="monotone" dataKey="accuracy" stroke="#2563eb" strokeWidth={3} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Bảng chẩn đoán */}
            <div className="bg-white rounded shadow overflow-x-auto">
                <table className="min-w-full border-collapse">
                    <thead className="bg-blue-50">
                        <tr>
                            {[
                                "Ảnh da",
                                "Mã bệnh nhân",
                                "Ngày",
                                "Kết quả AI",
                                "Độ chính xác (%)",
                                "Tình trạng",
                                "Hành động",
                            ].map((h) => (
                                <th
                                    key={h}
                                    className="text-left px-4 py-3 text-sm font-semibold text-gray-600"
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((r) => (
                            <tr key={r.id} className="border-t hover:bg-gray-50">
                                <td className="px-4 py-3">
                                    <img
                                        src={r.image}
                                        alt="skin"
                                        className="w-16 h-16 object-cover rounded cursor-pointer"
                                        onClick={() => {
                                            setSelected(r);
                                            setShowImage(true);
                                        }}
                                    />
                                </td>
                                <td className="px-4 py-3 font-medium">{r.patientId}</td>
                                <td className="px-4 py-3">{r.date}</td>
                                <td className="px-4 py-3">{r.result}</td>
                                <td className="px-4 py-3 flex items-center gap-2">
                                    {r.accuracy}%
                                    <Info
                                        size={15}
                                        className="text-gray-400 cursor-pointer"
                                        title="AI confidence level: Xác suất mô hình tin tưởng vào kết quả chẩn đoán."
                                    />
                                </td>
                                <td className="px-4 py-3">
                                    <span
                                        className={`px-2 py-1 rounded text-xs ${r.confirmed === "Đã xác nhận"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-yellow-100 text-yellow-700"
                                            }`}
                                    >
                                        {r.confirmed}
                                    </span>
                                </td>
                                <td className="px-4 py-3 flex gap-2 text-gray-600">
                                    <button
                                        onClick={() => handleConfirm(r.id)}
                                        className="hover:text-green-600"
                                        title="Xác nhận kết quả"
                                    >
                                        <CheckCircle size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleEditNote(r.id)}
                                        className="hover:text-blue-600"
                                        title="Chỉnh sửa ghi chú"
                                    >
                                        <Edit size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(r.id)}
                                        className="hover:text-red-600"
                                        title="Xóa kết quả"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Popup xem ảnh */}
            <AnimatePresence>
                {showImage && selected && (
                    <>
                        <motion.div
                            className="fixed inset-0 bg-black/50 z-40"
                            onClick={() => setShowImage(false)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                        <motion.div
                            className="fixed inset-0 flex justify-center items-center z-50"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                        >
                            <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full text-center">
                                <h2 className="font-semibold text-gray-700 mb-4">
                                    🩺 Kết quả chẩn đoán chi tiết
                                </h2>
                                <img
                                    src={selected.image}
                                    alt="skin preview"
                                    className="w-full h-auto rounded-lg mb-3"
                                />
                                <p className="text-gray-600">
                                    <strong>Kết quả:</strong> {selected.result} <br />
                                    <strong>Độ chính xác:</strong> {selected.accuracy}% <br />
                                    <strong>Ghi chú:</strong> {selected.notes}
                                </p>
                                <div className="mt-4">
                                    <button
                                        onClick={() => setShowImage(false)}
                                        className="px-4 py-2 bg-blue-600 text-white rounded"
                                    >
                                        Đóng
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
