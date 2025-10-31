import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, User, Stethoscope, Clock, FileText } from "lucide-react";
import dayjs from "dayjs";

const SAMPLE_BOOKINGS = Array.from({ length: 10 }).map((_, i) => ({
    id: 5000 + i,
    patient: ["Linh", "Minh", "Hà", "Phúc", "Nhi", "An"][i % 6],
    doctor: ["Bs. Huy", "Bs. Trang", "Bs. Tuấn", "Bs. My"][i % 4],
    date: dayjs().add(i, "day").format("YYYY-MM-DD"),
    time: `${9 + (i % 5)}:00`,
    status: ["Chờ", "Đã xác nhận", "Đã hủy"][i % 3],
    notes: ["Khám da liễu", "Theo dõi mụn", "Tái khám", "Tư vấn sản phẩm"][i % 4],
    image: "https://i.ibb.co/8zQz5Gp/skincare.jpg",
}));

export default function BookingManagement() {
    const [bookings, setBookings] = useState(SAMPLE_BOOKINGS);
    const [view, setView] = useState("table"); // table | calendar
    const [query, setQuery] = useState("");
    const [filterDate, setFilterDate] = useState("");
    const [filterDoctor, setFilterDoctor] = useState("All");
    const [filterStatus, setFilterStatus] = useState("All");
    const [selected, setSelected] = useState(null);

    const filtered = useMemo(() => {
        return bookings.filter((b) => {
            const q = query.toLowerCase();
            return (
                (!query ||
                    b.patient.toLowerCase().includes(q) ||
                    b.doctor.toLowerCase().includes(q)) &&
                (!filterDate || b.date === filterDate) &&
                (filterDoctor === "All" || b.doctor === filterDoctor) &&
                (filterStatus === "All" || b.status === filterStatus)
            );
        });
    }, [bookings, query, filterDate, filterDoctor, filterStatus]);

    function updateStatus(id, newStatus) {
        setBookings((prev) =>
            prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
        );
    }

    function updateNotes(id, newNotes) {
        setBookings((prev) =>
            prev.map((b) => (b.id === id ? { ...b, notes: newNotes } : b))
        );
    }

    return (
        <motion.div
            className="p-6 space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-gray-700">
                    Booking Management
                </h1>
                <button
                    onClick={() => setView(view === "table" ? "calendar" : "table")}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    {view === "table" ? "📅 Xem dạng Lịch" : "📋 Xem dạng Bảng"}
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded shadow flex flex-wrap gap-3 items-center">
                <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="🔍 Tìm theo tên bệnh nhân hoặc bác sĩ"
                    className="px-3 py-2 border rounded flex-1"
                />

                <input
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="px-3 py-2 border rounded"
                />

                <select
                    value={filterDoctor}
                    onChange={(e) => setFilterDoctor(e.target.value)}
                    className="px-3 py-2 border rounded"
                >
                    <option value="All">Tất cả bác sĩ</option>
                    {[...new Set(bookings.map((b) => b.doctor))].map((d) => (
                        <option key={d}>{d}</option>
                    ))}
                </select>

                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-3 py-2 border rounded"
                >
                    <option value="All">Tất cả trạng thái</option>
                    <option value="Chờ">Chờ</option>
                    <option value="Đã xác nhận">Đã xác nhận</option>
                    <option value="Đã hủy">Đã hủy</option>
                </select>
            </div>

            {/* Table View */}
            {view === "table" && (
                <motion.div
                    className="bg-white rounded-lg shadow overflow-x-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <table className="w-full border-collapse">
                        <thead className="bg-blue-50">
                            <tr>
                                <th className="px-4 py-3 text-left">Mã đặt</th>
                                <th className="px-4 py-3 text-left">Bệnh nhân</th>
                                <th className="px-4 py-3 text-left">Bác sĩ</th>
                                <th className="px-4 py-3 text-left">Ngày</th>
                                <th className="px-4 py-3 text-left">Giờ</th>
                                <th className="px-4 py-3 text-left">Trạng thái</th>
                                <th className="px-4 py-3 text-left">Ghi chú</th>
                                <th className="px-4 py-3 text-left">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((b) => (
                                <tr key={b.id} className="border-t hover:bg-blue-50">
                                    <td className="px-4 py-3">{b.id}</td>
                                    <td className="px-4 py-3">{b.patient}</td>
                                    <td className="px-4 py-3">{b.doctor}</td>
                                    <td className="px-4 py-3">{b.date}</td>
                                    <td className="px-4 py-3">{b.time}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`px-2 py-1 rounded text-xs ${b.status === "Đã xác nhận"
                                                    ? "bg-green-100 text-green-700"
                                                    : b.status === "Chờ"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {b.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">{b.notes}</td>
                                    <td className="px-4 py-3 flex gap-2 text-sm">
                                        <button
                                            onClick={() => setSelected(b)}
                                            className="px-2 py-1 border rounded hover:bg-gray-100"
                                        >
                                            👁️ Xem
                                        </button>
                                        <button
                                            onClick={() => updateStatus(b.id, "Đã xác nhận")}
                                            className="px-2 py-1 border rounded hover:bg-green-100 text-green-600"
                                        >
                                            ✅
                                        </button>
                                        <button
                                            onClick={() => updateStatus(b.id, "Đã hủy")}
                                            className="px-2 py-1 border rounded hover:bg-red-100 text-red-600"
                                        >
                                            ❌
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            )}

            {/* Calendar View */}
            {view === "calendar" && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-7 gap-3 bg-white p-6 rounded-lg shadow"
                >
                    {[...Array(7)].map((_, i) => {
                        const day = dayjs().add(i, "day");
                        const daily = bookings.filter((b) => b.date === day.format("YYYY-MM-DD"));
                        return (
                            <div key={i} className="border rounded p-2 min-h-[120px]">
                                <h3 className="font-semibold text-gray-600 mb-2">
                                    {day.format("DD/MM")} ({day.format("ddd")})
                                </h3>
                                <ul className="space-y-1 text-sm">
                                    {daily.map((b) => (
                                        <li
                                            key={b.id}
                                            onClick={() => setSelected(b)}
                                            className={`cursor-pointer px-2 py-1 rounded ${b.status === "Đã xác nhận"
                                                    ? "bg-green-100 text-green-700"
                                                    : b.status === "Chờ"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {b.time} - {b.patient}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </motion.div>
            )}

            {/* Modal xem chi tiết */}
            <AnimatePresence>
                {selected && (
                    <>
                        <motion.div
                            className="fixed inset-0 bg-black/40 z-40"
                            onClick={() => setSelected(null)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                        <motion.div
                            className="fixed inset-0 z-50 flex items-center justify-center"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                        >
                            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-700">
                                    <CalendarDays size={20} /> Chi tiết lịch khám
                                </h2>

                                <div className="space-y-2 text-gray-700">
                                    <Info icon={<User />} label="Bệnh nhân" value={selected.patient} />
                                    <Info icon={<Stethoscope />} label="Bác sĩ" value={selected.doctor} />
                                    <Info icon={<Clock />} label="Thời gian" value={`${selected.date} - ${selected.time}`} />
                                    <Info icon={<FileText />} label="Trạng thái" value={selected.status} />
                                </div>

                                <div className="mt-4">
                                    <p className="font-medium">Ghi chú:</p>
                                    <textarea
                                        className="w-full border rounded px-3 py-2 mt-2"
                                        value={selected.notes}
                                        onChange={(e) =>
                                            setSelected({ ...selected, notes: e.target.value })
                                        }
                                    />
                                </div>

                                <div className="mt-4">
                                    <img
                                        src={selected.image}
                                        alt="attached"
                                        className="rounded-lg shadow w-full h-40 object-cover"
                                    />
                                </div>

                                <div className="flex justify-end gap-2 mt-5">
                                    <button
                                        onClick={() => updateNotes(selected.id, selected.notes)}
                                        className="px-4 py-2 border rounded hover:bg-gray-100"
                                    >
                                        💾 Lưu ghi chú
                                    </button>
                                    <button
                                        onClick={() => setSelected(null)}
                                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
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

function Info({ icon, label, value }) {
    return (
        <div className="flex items-center gap-2">
            <span className="text-blue-500">{icon}</span>
            <span className="font-medium">{label}:</span>
            <span className="text-gray-600">{value}</span>
        </div>
    );
}
