import { useEffect, useState } from "react";
import IncidentMap from "../components/map/IncidentMap";
import ReportButton from "../components/user/ReportButton";
import UserReportHistory from "../components/user/UserReportHistory";
import LanguageSwitcher from "../components/common/LanguageSwitcher";
import NotificationBell from "../components/user/NotificationBell";
import ProfileDropdown from "../components/user/ProfileDropdown";
import ThemeToggle from "../components/common/ThemeToggle";
import GPSToggle from "../components/common/GPSToggle";
import UserSidebar from "../components/user/UserSidebar";
import { useTranslation } from "react-i18next";
import { getMyReports } from "../services/userService";

function UserDashboard() {
    const { t } = useTranslation();
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [activeTab, setActiveTab] = useState("overview");
    const [reports, setReports] = useState([]);

    const loadReports = async () => {
        try {
            const response = await getMyReports();
            if (response.data.success) {
                setReports(response.data.data || []);
            } else {
                setReports([]);
            }
        } catch (error) {
            console.log("Load Reports Error:", error);
        }
    };

    useEffect(() => {
        loadReports();
    }, []);

    // Summary counters for quick user stats
    const totalReports = reports.length;
    const verifiedCount = reports.filter((r) => r.status === "Verified").length;
    const pendingCount = reports.filter((r) => r.status === "Pending").length;
    const resolvedCount = reports.filter((r) => r.status === "Resolved").length;

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col lg:flex-row transition-colors">
            {/* Sidebar Navigation */}
            <UserSidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                totalReports={totalReports}
                pendingCount={pendingCount}
                user={user}
            />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
                {/* Top Header Bar */}
                <header className="px-6 py-5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-sm sticky top-0 z-50">
                    <div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white capitalize flex items-center gap-2">
                            {activeTab === "overview" && "📊 Citizen Safety Dashboard"}
                            {activeTab === "map" && "🗺️ Live Incident Map & GPS Navigation"}
                            {activeTab === "history" && "📋 My Report History & Status Updates"}
                        </h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                            Welcome back, {user.name || "Citizen"}! Stay safe and connected.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <GPSToggle showLabel={false} size="sm" />
                        <NotificationBell />
                        <LanguageSwitcher />
                        <ProfileDropdown />
                    </div>
                </header>

                {/* Main Tab Content */}
                <main className="p-4 sm:p-6 lg:p-8 space-y-8 flex-1">
                    {/* OVERVIEW TAB */}
                    {activeTab === "overview" && (
                        <div className="space-y-8 animate-fade-in">
                            {/* Quick User Stats Banner */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-lg">
                                        📋
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                            My Reports
                                        </p>
                                        <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                                            {totalReports}
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-lg">
                                        ⏳
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                            Pending
                                        </p>
                                        <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                                            {pendingCount}
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-lg">
                                        ✅
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                            Verified
                                        </p>
                                        <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                                            {verifiedCount}
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-lg">
                                        🎉
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                            Resolved
                                        </p>
                                        <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                                            {resolvedCount}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Action CTA Banner */}
                            <div className="flex items-center">
                                <ReportButton />
                            </div>

                            {/* Live Incident Map Section */}
                            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-6 border border-slate-200/80 dark:border-slate-800">
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                                        🗺️ Live Incident Map & GPS Navigation
                                    </h2>
                                    <span className="text-xs font-semibold px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-full flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                                        Live Realtime Feed
                                    </span>
                                </div>

                                <IncidentMap />
                            </div>

                            {/* Recent Report History Preview */}
                            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-6 border border-slate-200/80 dark:border-slate-800">
                                <UserReportHistory reports={reports} />
                            </div>
                        </div>
                    )}

                    {/* LIVE MAP & GPS TAB */}
                    {activeTab === "map" && (
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-6 border border-slate-200/80 dark:border-slate-800 animate-fade-in space-y-4">
                            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                                    🗺️ Live Incident Map & GPS Navigation
                                </h2>
                            </div>

                            <IncidentMap />
                        </div>
                    )}

                    {/* MY REPORT HISTORY TAB */}
                    {activeTab === "history" && (
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-6 border border-slate-200/80 dark:border-slate-800 animate-fade-in">
                            <UserReportHistory reports={reports} />
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default UserDashboard;