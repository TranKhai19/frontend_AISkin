import React, { useState, useMemo } from "react";
import {
    LineChart, Line, PieChart, Pie, Cell,
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { Calendar } from "lucide-react";

export default function ReportManagement() {
    const [filter, setFilter] = useState("month");

    // 🧠 Dữ liệu giả lập
    const userGrowth = [
        { month: "Jan", users: 120 },
        { month: "Feb", users: 180 },
        { month: "Mar", users: 240 },
        { month: "Apr", users: 320 },
        { month: "May", users: 450 },
        { month: "Jun", users: 500 },
    ];

    const diseaseData = [
        { name: "Mụn viêm", value: 400 },
        { name: "Viêm da", value: 300 },
        { name: "Da khô", value: 300 },
        { name: "Da nhờn", value: 200 },
        { name: "Thâm nám", value: 150 },
    ];

    const aiPerformance = [
        { time: "T1", accuracy: 89 },
        { time: "T2", accuracy: 92 },
        { time: "T3", accuracy: 93 },
        { time: "T4", accuracy: 94 },
        { time: "T5", accuracy: 96 },
    ];

    const bookingFrequency = [
        { name: "Thứ 2", bookings: 50 },
        { name: "Thứ 3", bookings: 80 },
        { name: "Thứ 4", bookings: 90 },
        { name: "Thứ 5", bookings: 60 },
        { name: "Thứ 6", bookings: 100 },
        { name: "Thứ 7", bookings: 120 },
    ];

    const topDoctors = [
        { name: "Bs. Trang", patients: 120 },
        { name: "Bs. Huy", patients: 110 },
        { name: "Bs. My", patients: 95 },
    ];

    const topDiseases = [
        { name: "Mụn viêm", cases: 230 },
        { name: "Viêm da", cases: 190 },
        { name: "Da nhờn", cases: 160 },
    ];

    // 🎨 Màu sắc cho biểu đồ tròn
    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#E91E63"];

    // 📤 Xuất PDF
    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text("📊 Báo cáo thống kê AI SkinCare", 14, 20);
        autoTable(doc, {
            head: [["Hạng mục", "Giá trị"]],
            body: [
                ["Tổng người dùng", "500+"],
                ["Tổng lượt đặt khám", "1200+"],
                ["Độ chính xác AI trung bình", "94%"],
            ],
        });
        doc.save("report-summary.pdf");
    };

    // 📊 Xuất Excel
    const exportExcel = () => {
        const ws = XLSX.utils.json_to_sheet([
            { Metric: "Tổng người dùng", Value: "500+" },
            { Metric: "Tổng lượt đặt khám", Value: "1200+" },
            { Metric: "Độ chính xác AI trung bình", Value: "94%" },
        ]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Report");
        XLSX.writeFile(wb, "report-summary.xlsx");
    };

    return (
        <motion.div
            className="p-6 space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold text-gray-700">📈 Báo cáo tổng hợp</h1>

                <div className="flex gap-3">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="border px-3 py-2 rounded"
                    >
                        <option value="day">Theo ngày</option>
                        <option value="week">Theo tuần</option>
                        <option value="month">Theo tháng</option>
                    </select>

                    <button onClick={exportPDF} className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600">
                        📕 PDF
                    </button>
                    <button onClick={exportExcel} className="bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600">
                        📗 Excel
                    </button>
                </div>
            </div>

            {/* 1️⃣ Biểu đồ tăng trưởng người dùng */}
            <div className="bg-white p-5 rounded shadow">
                <h2 className="font-semibold mb-3 text-gray-700">📅 Số lượng người dùng theo tháng</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={userGrowth}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="users" stroke="#2563eb" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* 2️⃣ Biểu đồ loại bệnh phổ biến */}
            <div className="bg-white p-5 rounded shadow">
                <h2 className="font-semibold mb-3 text-gray-700">🩺 Loại bệnh phổ biến</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie data={diseaseData} cx="50%" cy="50%" label outerRadius={120} dataKey="value">
                            {diseaseData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* 3️⃣ Biểu đồ hiệu suất AI */}
            <div className="bg-white p-5 rounded shadow">
                <h2 className="font-semibold mb-3 text-gray-700">🤖 Hiệu suất AI theo thời gian</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={aiPerformance}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* 4️⃣ Biểu đồ tần suất đặt khám */}
            <div className="bg-white p-5 rounded shadow">
                <h2 className="font-semibold mb-3 text-gray-700">📅 Tần suất đặt khám</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={bookingFrequency}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="bookings" fill="#3b82f6" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* 5️⃣ Top bác sĩ & bệnh */}
            <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded shadow">
                    <h2 className="font-semibold mb-3 text-gray-700">🏥 Top bác sĩ</h2>
                    <ul className="space-y-2">
                        {topDoctors.map((d, i) => (
                            <li key={i} className="flex justify-between">
                                <span>{i + 1}. {d.name}</span>
                                <span className="text-blue-600 font-semibold">{d.patients} bệnh nhân</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-white p-5 rounded shadow">
                    <h2 className="font-semibold mb-3 text-gray-700">🧬 Bệnh lý phổ biến</h2>
                    <ul className="space-y-2">
                        {topDiseases.map((d, i) => (
                            <li key={i} className="flex justify-between">
                                <span>{i + 1}. {d.name}</span>
                                <span className="text-green-600 font-semibold">{d.cases} ca</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    );
}
