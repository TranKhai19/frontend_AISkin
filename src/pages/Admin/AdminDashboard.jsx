import React from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend,
} from "recharts";
import { Users, Calendar, BarChart3 } from "lucide-react";

export default function AdminDashboard() {
    // Dữ liệu cho biểu đồ tròn
    const pieData = [
        { name: "Female Customers", value: 36 },
        { name: "Male Customers", value: 24 },
        { name: "Children", value: 12 },
        { name: "Middle-aged", value: 20 },
        { name: "Elderly", value: 8 },
    ];
    const COLORS = ["#2563eb", "#1d4ed8", "#3b82f6", "#60a5fa", "#93c5fd"];

    // Dữ liệu cho biểu đồ cột
    const barData = [
        { name: "B1", quantity: 1000 },
        { name: "B2", quantity: 430 },
        { name: "B3", quantity: 560 },
        { name: "B4", quantity: 784 },
    ];

    // Dữ liệu cho biểu đồ ngang (Booking)
    const bookingData = [
        { week: "Week 1", value: 80 },
        { week: "Week 2", value: 40 },
        { week: "Week 3", value: 90 },
        { week: "Week 4", value: 100 },
    ];

    return (
        <div className="p-6 space-y-8">
            {/* Statistic Cards */}
            <section className="grid grid-cols-4 gap-6">
                <Card title="Customer" value="341+" icon={<Users />} />
                <Card title="Booking" value="250+" icon={<Calendar />} />
                <Card title="Reports" value="250+" icon={<BarChart3 />} />
                <Card title="Staff" value="50+" icon={<Users />} />
            </section>

            {/* Charts Section */}
            <section className="grid grid-cols-2 gap-6">
                {/* Biểu đồ tròn */}
                <div className="bg-white rounded-xl shadow p-6">
                    <h3 className="text-center font-semibold mb-4">
                        Customer Distribution - Dermatology Center
                    </h3>
                    <PieChart width={400} height={300}>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                            label
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </div>

                {/* Biểu đồ cột */}
                <div className="bg-white rounded-xl shadow p-6">
                    <h3 className="text-center font-semibold mb-4">Common diseases</h3>
                    <BarChart width={400} height={300} data={barData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="quantity" fill="#3B82F6" />
                    </BarChart>
                </div>
            </section>

            {/* Booking Bar Section */}
            <section className="bg-blue-100 p-6 rounded-xl shadow">
                <h3 className="text-lg font-semibold mb-4 text-gray-700">Booking July</h3>
                {bookingData.map((item) => (
                    <div key={item.week} className="mb-3">
                        <p className="text-sm font-medium text-gray-600 mb-1">{item.week}</p>
                        <div className="w-full bg-blue-200 rounded-full h-4">
                            <div
                                className="bg-blue-700 h-4 rounded-full"
                                style={{ width: `${item.value}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
}

function Card({ title, value, icon }) {
    return (
        <div className="bg-white p-4 rounded-xl shadow flex items-center gap-3">
            <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">{icon}</div>
            <div>
                <p className="text-gray-500">{title}</p>
                <h2 className="text-2xl font-bold text-blue-600">{value}</h2>
            </div>
        </div>
    );
}
