import { useState } from "react";
import { Link } from "react-router-dom";
import LanguageSwitcher from "../common/LanguageSwitcher";
import ThemeToggle from "../common/ThemeToggle";
import GPSToggle from "../common/GPSToggle";

function UserSidebar({
    activeTab,
    setActiveTab,
    totalReports = 0,
    pendingCount = 0,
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
            id: "map",
            label: "Live Map & Safe GPS",
            icon: "🗺️"
        },
        {
            id: "history",
            label: "My Report History",
            icon: "📋",
            badge: totalReports > 0 ? totalReports : null,
            badgeColor: "bg-blue-600"
        },
        {
            id: "report-new",
            label: "Report New Incident",
            icon: "📸",
            badge: "New",
            badgeColor: "bg-emerald-500 animate-pulse"
        }
    ];

    return (
        <aside className="w-full lg:w-72 bg-white dark:bg-slate-900 border-r border-b lg:border-b-0 border-slate-200 dark:border-slate-800 flex flex-col justify-between shrink-0 shadow-xl transition-all duration-300">
            {/* Top Brand Header & Mobile Toggle */}
            <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <Link to="/user-dashboard" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform">
                        🛡️
                    </div>
                    <div>
                        <h1 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                            CrowdSafe
                        </h1>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/50">
                            Citizen Safety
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
                    Citizen Menu
                </p>

                {navItems.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => {
                                setIsMobileOpen(false);
                                if (item.id === "report-new") {
                                    window.location.href = "/report";
                                } else {
                                    setActiveTab(item.id);
                                }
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
                        Account & Tools
                    </p>

                    <Link
                        to="/profile"
                        onClick={() => setIsMobileOpen(false)}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                        <span className="text-base">👤</span>
                        <span>My Profile</span>
                    </Link>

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

            {/* Bottom Controls & User Profile Footer */}
            <div className={`${isMobileOpen ? "block" : "hidden lg:block"} p-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2.5 bg-slate-50/50 dark:bg-slate-900/50`}>
                <LanguageSwitcher fullWidth={true} />
                <ThemeToggle fullWidth={true} />
                <GPSToggle fullWidth={true} />

                <div className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs shrink-0">
                            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {user.name || "User"}
                            </p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                {user.email || "user@crowdsafe.com"}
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

export default UserSidebar;
