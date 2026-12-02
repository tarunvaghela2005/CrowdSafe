import { useState } from "react";
import { Link } from "react-router-dom";
import LanguageSwitcher from "../common/LanguageSwitcher";
import ThemeToggle from "../common/ThemeToggle";

function AdminSidebar({
    activeTab,
    setActiveTab,
    pendingCount = 0,
    duplicateCount = 0,
    fakeCount = 0,
    user = {}
}) {
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const navItems = [
        {
            id: "overview",
            label: "Dashboard Overview",
            icon: "📊"
        },
        {
            id: "incidents",
            label: "Incident Management",
            icon: "📋",
            badge: pendingCount > 0 ? pendingCount : null,
            badgeColor: "bg-amber-500"
        },
        {
            id: "duplicates",
            label: "Duplicate Report Alerts",
            icon: "👯",
            badge: duplicateCount > 0 ? duplicateCount : null,
            badgeColor: "bg-purple-600 animate-pulse"
        },
        {
            id: "fake-alerts",
            label: "Fake Report Alerts",
            icon: "⚠️",
            badge: fakeCount > 0 ? fakeCount : null,
            badgeColor: "bg-red-500 animate-pulse"
        },
        {
            id: "ai-intelligence",
            label: "AI Intelligence",
            icon: "🤖"
        },
        {
            id: "users",
            label: "User Management",
            icon: "👥"
        },
        {
            id: "analytics",
            label: "Analytics & Trends",
            icon: "📈"
        }
    ];

    return (
        <aside className="w-full lg:w-72 bg-white dark:bg-slate-900 border-r border-b lg:border-b-0 border-slate-200 dark:border-slate-800 flex flex-col justify-between shrink-0 shadow-xl transition-all duration-300">
            {/* Top Brand Header & Mobile Toggle */}
            <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <Link to="/admin-dashboard" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform">
                        🛡️
                    </div>
                    <div>
                        <h1 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                            CrowdSafe
                        </h1>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/80 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800/50">
                            Admin Center
                        </span>
                    </div>
                </Link>

                {/* Mobile Menu Toggle Button */}
                <button
                    type="button"
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                    className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-base hover:bg-slate-200 transition"
                    aria-label="Toggle Navigation Menu"
                >
                    {isMobileOpen ? "✕ Close" : "☰ Menu"}
                </button>
            </div>

            {/* Navigation Links - Collapsible on Mobile */}
            <div className={`${isMobileOpen ? "block" : "hidden lg:block"} p-4 flex-1 space-y-1.5 overflow-y-auto`}>
                <p className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Command Menu
                </p>

                {navItems.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => {
                                setIsMobileOpen(false);
                                setActiveTab(item.id);
                            }}
                            className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-extrabold transition-all duration-200 ${
                                isActive
                                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 scale-[1.02]"
                                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white"
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-base">{item.icon}</span>
                                <span>{item.label}</span>
                            </div>

                            {item.badge && (
                                <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-black text-white ${
                                        isActive ? "bg-white/30 text-white" : item.badgeColor
                                    }`}
                                >
                                    {item.badge}
                                </span>
                            )}
                        </button>
                    );
                })}

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-1.5">
                    <p className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        Preferences
                    </p>

                    <Link
                        to="/settings"
                        onClick={() => setIsMobileOpen(false)}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                        <span className="text-base">⚙️</span>
                        <span>Settings</span>
                    </Link>
                </div>
            </div>

            {/* Bottom Controls & Admin Profile Footer */}
            <div className={`${isMobileOpen ? "block" : "hidden lg:block"} p-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2.5 bg-slate-50/50 dark:bg-slate-900/50`}>
                <LanguageSwitcher fullWidth={true} />
                <ThemeToggle fullWidth={true} />

                <div className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs shrink-0">
                            {user.name ? user.name.charAt(0).toUpperCase() : "A"}
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {user.name || "Administrator"}
                            </p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                {user.email || "admin@crowdsafe.com"}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            localStorage.removeItem("token");
                            localStorage.removeItem("user");
                            window.location.href = "/login";
                        }}
                        className="p-1.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/50 text-xs font-bold transition"
                        title="Logout"
                    >
                        🚪
                    </button>
                </div>
            </div>
        </aside>
    );
}

export default AdminSidebar;
