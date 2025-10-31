import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
    Save,
    RefreshCcw,
    ImageIcon,
    Globe,
    Moon,
    User,
    PlusSquare,
    Trash2,
    Download,
    FileText,
    Calendar,
    ToggleRight,
} from "lucide-react";

/**
 * System Settings Page (Admin)
 *
 * - Four tabs: General / Role Management / AI Configuration / Activity Logs
 * - Local state + localStorage demo persistence
 * - Hooks provided where you can call backend APIs (commented)
 *
 * Integrate into Admin layout route: /admin/settings
 */

const DEFAULT = {
    general: {
        systemName: "AISkin",
        adminEmail: "admin@aiskin.com",
        logoDataUrl: "", // base64 preview
        language: "Vietnamese",
        darkMode: false,
    },
    roles: [
        { id: "admin", name: "Admin", desc: "Full access", perms: { create: true, read: true, update: true, delete: true } },
        { id: "doctor", name: "Doctor", desc: "Doctor access", perms: { create: true, read: true, update: true, delete: false } },
        { id: "user", name: "User", desc: "Normal user", perms: { create: true, read: true, update: false, delete: false } },
    ],
    aiConfig: {
        confidence: 90,
        apiKey: "",
        modelVersion: "v1.0",
        autoRetrain: false,
        lastUpdate: "2025-10-25",
        lastAccuracy: 93.8,
    },
    logs: [
        { time: "2025-10-25 10:25", user: "admin@aiskin.com", action: "Updated AI Model", status: "Success", ip: "127.0.0.1" },
        { time: "2025-10-24 09:12", user: "admin@aiskin.com", action: "Added role 'Support'", status: "Success", ip: "127.0.0.1" },
        { time: "2025-10-23 14:00", user: "admin@aiskin.com", action: "Restore defaults", status: "Success", ip: "127.0.0.1" },
    ],
};

function useLocalSettings() {
    const KEY = "aiskin_system_settings_v1";
    const [state, setState] = useState(() => {
        try {
            const raw = localStorage.getItem(KEY);
            return raw ? JSON.parse(raw) : DEFAULT;
        } catch {
            return DEFAULT;
        }
    });
    useEffect(() => {
        try {
            localStorage.setItem(KEY, JSON.stringify(state));
        } catch { }
    }, [state]);

    const restoreDefaults = () => setState(DEFAULT);
    return { state, setState, restoreDefaults };
}

export default function SystemSettings() {
    const { state, setState, restoreDefaults } = useLocalSettings();
    const [tab, setTab] = useState("general");
    const [saving, setSaving] = useState(false);

    // local copies for editing (so user can Cancel later if you add that)
    const [general, setGeneral] = useState(state.general);
    const [roles, setRoles] = useState(state.roles);
    const [aiConfig, setAiConfig] = useState(state.aiConfig);
    const [logs, setLogs] = useState(state.logs);

    useEffect(() => {
        setGeneral(state.general);
        setRoles(state.roles);
        setAiConfig(state.aiConfig);
        setLogs(state.logs);
    }, [state]);

    // Save to "backend" (here we persist to localStorage + log action)
    const handleSaveAll = async () => {
        setSaving(true);
        try {
            // Example: call backend API to save configuration
            // await fetch('/api/admin/settings', { method: 'POST', body: JSON.stringify({ general, roles, aiConfig }) });

            // update local persisted state and logs
            const newLog = {
                time: new Date().toISOString().slice(0, 16).replace("T", " "),
                user: "admin@aiskin.com",
                action: "Saved system settings",
                status: "Success",
                ip: "127.0.0.1",
            };
            setState({ general, roles, aiConfig, logs: [newLog, ...logs] });
            setLogs((s) => [newLog, ...s]);
        } catch (err) {
            const failLog = {
                time: new Date().toISOString().slice(0, 16).replace("T", " "),
                user: "admin@aiskin.com",
                action: "Save system settings",
                status: "Failed",
                ip: "127.0.0.1",
            };
            setLogs((s) => [failLog, ...s]);
            // optionally show toast
        } finally {
            setSaving(false);
        }
    };

    const handleRestoreDefaults = () => {
        // Optionally confirm
        if (!window.confirm("Bạn có chắc muốn khôi phục mặc định?")) return;
        restoreDefaults();
    };

    // Role management helpers
    const addRole = () => {
        const id = `role_${Date.now()}`;
        setRoles((r) => [...r, { id, name: "New Role", desc: "", perms: { create: false, read: true, update: false, delete: false } }]);
    };
    const updateRole = (id, patch) => {
        setRoles((r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x)));
    };
    const removeRole = (id) => {
        if (!window.confirm("Xóa vai trò này?")) return;
        setRoles((r) => r.filter((x) => x.id !== id));
    };

    // Logo upload
    const handleLogoUpload = (file) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => setGeneral((g) => ({ ...g, logoDataUrl: e.target.result }));
        reader.readAsDataURL(file);
    };

    // Logs CSV export
    const exportLogsCSV = () => {
        const header = ["Time", "User", "Action", "Status", "IP"];
        const rows = logs.map((l) => [l.time, l.user, l.action, l.status, l.ip]);
        const csv = [header, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `activity_logs_${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    // Save changes per-section quickly (role toggles autosave example)
    const updateRolesAndSave = (newRoles) => {
        setRoles(newRoles);
        // optionally autosave to backend here; we just update state for now
        setState((s) => ({ ...s, roles: newRoles }));
    };

    // Small helper to display status badge
    const StatusBadge = ({ s }) => (
        <span className={`px-2 py-1 rounded text-xs ${s === "Success" ? "bg-green-100 text-green-700" : s === "Warning" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>
            {s}
        </span>
    );

    return (
        <motion.div className="p-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-800">⚙️ System Settings</h1>
                    <p className="text-sm text-gray-500">Quản trị cấu hình hệ thống, vai trò và AI</p>
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={handleRestoreDefaults} className="flex items-center gap-2 px-4 py-2 rounded bg-gray-100 hover:bg-gray-200">
                        <RefreshCcw size={16} /> Restore Default
                    </button>
                    <button onClick={handleSaveAll} disabled={saving} className="flex items-center gap-2 px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
                        <Save size={16} /> {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded shadow-sm p-4">
                <div className="flex gap-2 mb-4">
                    {[
                        { key: "general", label: "General Settings" },
                        { key: "roles", label: "Role Management" },
                        { key: "ai", label: "AI Configuration" },
                        { key: "logs", label: "Activity Logs" },
                    ].map((t) => (
                        <button key={t.key} onClick={() => setTab(t.key)} className={`px-4 py-2 rounded-t ${tab === t.key ? "bg-white border-b-0 font-semibold" : "bg-gray-100 text-gray-600"}`}>
                            {t.label}
                        </button>
                    ))}
                </div>

                <div className="p-4 border border-t-0 rounded-b bg-gray-50 min-h-[320px]">
                    {tab === "general" && (
                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Left: form */}
                            <div className="space-y-4">
                                <label className="block text-sm text-gray-700">System Name</label>
                                <input value={general.systemName} onChange={(e) => setGeneral({ ...general, systemName: e.target.value })} className="w-full p-3 rounded border" />

                                <label className="block text-sm text-gray-700">Admin Email</label>
                                <input value={general.adminEmail} onChange={(e) => setGeneral({ ...general, adminEmail: e.target.value })} className="w-full p-3 rounded border" />

                                <label className="block text-sm text-gray-700">Language</label>
                                <select value={general.language} onChange={(e) => setGeneral({ ...general, language: e.target.value })} className="w-full p-3 rounded border">
                                    <option>Vietnamese</option>
                                    <option>English</option>
                                    <option>Chinese</option>
                                </select>

                                <label className="flex items-center gap-3">
                                    <ToggleRight size={18} />
                                    <span>Enable Dark Mode</span>
                                    <input type="checkbox" checked={general.darkMode} onChange={(e) => setGeneral({ ...general, darkMode: e.target.checked })} className="ml-auto" />
                                </label>

                                <div className="flex gap-2 mt-2">
                                    <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => { setState((s) => ({ ...s, general })); alert("Thay đổi General đã lưu local (cần gọi API lưu server)"); }}>
                                        Save General
                                    </button>
                                    <button className="px-4 py-2 border rounded" onClick={() => { setGeneral(state.general); }}>
                                        Cancel
                                    </button>
                                </div>
                            </div>

                            {/* Right: logo upload preview */}
                            <div className="space-y-4">
                                <label className="block text-sm text-gray-700">System Logo</label>
                                <div className="flex items-center gap-4">
                                    <div className="w-28 h-28 rounded bg-white flex items-center justify-center border">
                                        {general.logoDataUrl ? <img src={general.logoDataUrl} alt="logo" className="object-contain h-full" /> : <div className="text-gray-400"><ImageIcon size={32} /></div>}
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <input type="file" accept="image/*" onChange={(e) => handleLogoUpload(e.target.files[0])} />
                                        <small className="text-gray-500">PNG / JPG, recommended 200x200</small>
                                        <button className="px-3 py-2 bg-gray-100 rounded" onClick={() => setGeneral((g) => ({ ...g, logoDataUrl: "" }))}>Clear</button>
                                    </div>
                                </div>

                                <div className="bg-gray-100 p-3 rounded">
                                    <div className="text-sm text-gray-600">Preview theme</div>
                                    <div className="mt-3 p-2 border rounded bg-white">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center font-bold text-blue-700">AI</div>
                                            <div className="text-lg font-semibold">{general.systemName}</div>
                                        </div>
                                        <div className="mt-2 text-sm text-gray-500">{general.adminEmail}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {tab === "roles" && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <h3 className="font-semibold">Role Management</h3>
                                <div className="flex gap-2">
                                    <button onClick={addRole} className="px-3 py-2 bg-green-600 text-white rounded flex items-center gap-2"><PlusSquare size={16} /> Add New Role</button>
                                    <button onClick={() => { setState((s) => ({ ...s, roles })); alert("Roles saved locally"); }} className="px-3 py-2 border rounded">Save Roles</button>
                                </div>
                            </div>

                            <div className="overflow-x-auto bg-white rounded p-3">
                                <table className="w-full">
                                    <thead className="text-left text-sm text-gray-600">
                                        <tr>
                                            <th className="p-2">Role</th>
                                            <th className="p-2">Description</th>
                                            <th className="p-2">Create</th>
                                            <th className="p-2">Read</th>
                                            <th className="p-2">Update</th>
                                            <th className="p-2">Delete</th>
                                            <th className="p-2">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {roles.map((r) => (
                                            <tr key={r.id} className="border-t">
                                                <td className="p-2">
                                                    <input value={r.name} onChange={(e) => updateRole(r.id, { name: e.target.value })} className="p-2 border rounded w-40" />
                                                </td>
                                                <td className="p-2">
                                                    <input value={r.desc} onChange={(e) => updateRole(r.id, { desc: e.target.value })} className="p-2 border rounded w-full" />
                                                </td>
                                                {["create", "read", "update", "delete"].map((perm) => (
                                                    <td key={perm} className="p-2">
                                                        <label className="flex items-center gap-2">
                                                            <input type="checkbox" checked={r.perms[perm]} onChange={(e) => {
                                                                const newRoles = roles.map(x => x.id === r.id ? { ...x, perms: { ...x.perms, [perm]: e.target.checked } } : x);
                                                                updateRolesAndSave(newRoles);
                                                            }} />
                                                        </label>
                                                    </td>
                                                ))}
                                                <td className="p-2">
                                                    <button onClick={() => removeRole(r.id)} className="text-red-600"><Trash2 size={16} /></button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="text-sm text-gray-500">Tip: thay đổi sẽ được lưu khi bạn nhấn Save Roles / Save Changes.</p>
                        </div>
                    )}

                    {tab === "ai" && (
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <label className="block text-sm text-gray-700">Confidence Threshold (%)</label>
                                <input type="number" min={50} max={100} value={aiConfig.confidence} onChange={(e) => setAiConfig({ ...aiConfig, confidence: Number(e.target.value) })} className="w-48 p-2 border rounded" />

                                <label className="block text-sm text-gray-700">AI Model API Key</label>
                                <input value={aiConfig.apiKey} onChange={(e) => setAiConfig({ ...aiConfig, apiKey: e.target.value })} className="w-full p-2 border rounded" />

                                <label className="block text-sm text-gray-700">Model Version</label>
                                <select value={aiConfig.modelVersion} onChange={(e) => setAiConfig({ ...aiConfig, modelVersion: e.target.value })} className="p-2 border rounded w-48">
                                    <option>v1.0</option>
                                    <option>v2.0</option>
                                    <option>custom</option>
                                </select>

                                <label className="flex items-center gap-3 mt-2">
                                    <ToggleRight />
                                    <span>Enable Auto Retrain</span>
                                    <input type="checkbox" checked={aiConfig.autoRetrain} onChange={(e) => setAiConfig({ ...aiConfig, autoRetrain: e.target.checked })} className="ml-auto" />
                                </label>

                                <div className="flex gap-2 mt-4">
                                    <button onClick={() => { setState((s) => ({ ...s, aiConfig })); alert("AI config saved local (call backend to persist)"); }} className="px-4 py-2 bg-blue-600 text-white rounded">Save Model Config</button>
                                    <button onClick={() => setAiConfig(state.aiConfig)} className="px-4 py-2 border rounded">Cancel</button>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="bg-gray-50 p-4 rounded border">
                                    <div className="text-sm text-gray-500">Model Status</div>
                                    <div className="mt-2">
                                        <div className="font-medium">Last Model Update</div>
                                        <div className="text-sm text-gray-600">{aiConfig.lastUpdate} — Accuracy: {aiConfig.lastAccuracy}%</div>
                                    </div>
                                </div>

                                <div className="bg-white p-4 rounded shadow">
                                    <h4 className="font-medium mb-2">Quick Actions</h4>
                                    <div className="flex gap-2">
                                        <button className="px-3 py-2 border rounded">Trigger Retrain</button>
                                        <button className="px-3 py-2 border rounded">View Model Logs</button>
                                        <button className="px-3 py-2 border rounded flex items-center gap-2"><FileText size={14} /> Export Report</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {tab === "logs" && (
                        <div className="space-y-4">
                            <div className="flex gap-2 items-center">
                                <input type="date" className="p-2 border rounded" />
                                <select className="p-2 border rounded">
                                    <option value="">All Actions</option>
                                    <option value="update">Update</option>
                                    <option value="create">Create</option>
                                    <option value="delete">Delete</option>
                                </select>
                                <button onClick={exportLogsCSV} className="ml-auto px-3 py-2 bg-indigo-600 text-white rounded flex items-center gap-2"><Download size={16} /> Export CSV</button>
                            </div>

                            <div className="overflow-auto bg-white rounded">
                                <table className="w-full">
                                    <thead className="text-sm text-gray-600 bg-blue-50">
                                        <tr>
                                            <th className="p-3 text-left">Time</th>
                                            <th className="p-3 text-left">User</th>
                                            <th className="p-3 text-left">Action</th>
                                            <th className="p-3 text-left">Status</th>
                                            <th className="p-3 text-left">IP Address</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {logs.map((l, idx) => (
                                            <tr key={idx} className="border-t">
                                                <td className="p-3">{l.time}</td>
                                                <td className="p-3">{l.user}</td>
                                                <td className="p-3">{l.action}</td>
                                                <td className="p-3"><StatusBadge s={l.status} /></td>
                                                <td className="p-3">{l.ip}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="text-sm text-gray-500 mt-3">Note: Đây là giao diện front-end demo. Các thao tác Save nên gọi API backend (ví dụ: POST /admin/settings).</div>
        </motion.div>
    );
}
