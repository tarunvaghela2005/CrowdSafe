import { useEffect, useState } from "react";
import socket from "../socket/socket";
import {
    getStatistics,
    getReports,
    getUsers,
    changeUserRole,
    removeUser,
    updateReport
} from "../services/adminService";

import AdminSidebar from "../components/admin/AdminSidebar";
import DashboardStats from "../components/admin/DashboardStats";
import IncidentMapSection from "../components/admin/IncidentMapSection";
import ReportsTable from "../components/admin/ReportsTable";
import ReportDetailsModal from "../components/admin/ReportDetailsModal";
import UsersTable from "../components/admin/UsersTable";
import Analytics from "../components/admin/Analytics";
import AdminAIInsightsCard from "../components/admin/AdminAIInsightsCard";
import AIAnalyticsDashboard from "../components/admin/AIAnalyticsDashboard";
import AISummaryCards from "../components/admin/AISummaryCards";
import AISmartFilter from "../components/admin/AISmartFilter";
import AIRiskDistributionChart from "../components/admin/AIRiskDistributionChart";
import AIDashboardBanner from "../components/admin/AIDashboardBanner";
import AIExportButtons from "../components/admin/AIExportButtons";
import HighRiskAlert from "../components/admin/HighRiskAlert";
import DuplicateReportAlert from "../components/admin/DuplicateReportAlert";
import FakeReportAlert from "../components/admin/FakeReportAlert";
import AINotificationToast from "../components/admin/AINotificationToast";

function AdminDashboard() {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [activeTab, setActiveTab] = useState("overview");

    const [statistics, setStatistics] = useState({
        totalReports: 0,
        pendingReports: 0,
        verifiedReports: 0,
        resolvedReports: 0,
        rejectedReports: 0
    });

    const [reports, setReports] = useState([]);
    const [allReports, setAllReports] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedReport, setSelectedReport] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [riskFilter, setRiskFilter] = useState("All");
    const [verificationFilter, setVerificationFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortBy, setSortBy] = useState("Latest");

    const loadData = async () => {
        try {
            const stats = await getStatistics();
            setStatistics(stats.data.data);

            const reportData = await getReports();
            setReports(reportData.data.data);
            setAllReports(reportData.data.data);

            const userData = await getUsers();
            setUsers(userData.data.data);
        } catch (error) {
            console.error("Admin Load Error:", error);
        }
    };

    const clearFilters = () => {
        setSearchTerm("");
        setCategoryFilter("All");
        setPriorityFilter("All");
        setRiskFilter("All");
        setVerificationFilter("All");
        setStatusFilter("All");
        setSortBy("Latest");
    };

    useEffect(() => {
        loadData();
        socket.on("notification", loadData);
        return () => {
            socket.off("notification", loadData);
        };
    }, []);

    useEffect(() => {
        let filtered = [...allReports];

        if (searchTerm.trim() !== "") {
            filtered = filtered.filter(
                (report) =>
                    report.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    report.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    report.aiAnalysis?.summary?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (categoryFilter !== "All") {
            filtered = filtered.filter((report) => report.aiAnalysis?.category === categoryFilter);
        }

        if (priorityFilter !== "All") {
            filtered = filtered.filter((report) => report.aiAnalysis?.priority === priorityFilter);
        }

        if (riskFilter !== "All") {
            filtered = filtered.filter((report) => {
                const riskScore = report.aiAnalysis?.riskScore || 0;
                if (riskFilter === "High") return riskScore >= 70;
                if (riskFilter === "Medium") return riskScore >= 40 && riskScore < 70;
                if (riskFilter === "Low") return riskScore < 40;
                return true;
            });
        }

        if (verificationFilter !== "All") {
            filtered = filtered.filter((report) =>
                verificationFilter === "Genuine"
                    ? report.aiAnalysis?.isFake === false
                    : report.aiAnalysis?.isFake === true
            );
        }

        if (statusFilter !== "All") {
            filtered = filtered.filter((report) => report.status === statusFilter);
        }

        switch (sortBy) {
            case "Highest Risk":
                filtered.sort((a, b) => (b.aiAnalysis?.riskScore || 0) - (a.aiAnalysis?.riskScore || 0));
                break;
            case "Lowest Risk":
                filtered.sort((a, b) => (a.aiAnalysis?.riskScore || 0) - (b.aiAnalysis?.riskScore || 0));
                break;
            case "Latest":
                filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case "Oldest":
                filtered.sort((a, b) => new Date(a.createdAt) - new Date(a.createdAt));
                break;
            case "AI Confidence":
                filtered.sort((a, b) => (b.aiAnalysis?.confidence || 0) - (a.aiAnalysis?.confidence || 0));
                break;
            case "AI Priority": {
                const priorityOrder = { Critical: 4, High: 3, Medium: 2, Low: 1 };
                filtered.sort(
                    (a, b) => (priorityOrder[b.aiAnalysis?.priority] || 0) - (priorityOrder[a.aiAnalysis?.priority] || 0)
                );
                break;
            }
        }

        setReports(filtered);
    }, [
        searchTerm,
        categoryFilter,
        priorityFilter,
        riskFilter,
        verificationFilter,
        statusFilter,
        allReports,
        sortBy
    ]);

    // Counts for sidebar badges
    const duplicateCount = allReports.filter((r) => r.aiAnalysis?.duplicate?.isDuplicate === true).length;
    const fakeCount = allReports.filter((r) => r.aiAnalysis?.isFake === true).length;
    const pendingCount = statistics.pendingReports || 0;

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col lg:flex-row transition-colors">
            {/* Sidebar Navigation */}
            <AdminSidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                pendingCount={pendingCount}
                duplicateCount={duplicateCount}
                fakeCount={fakeCount}
                user={user}
            />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
                <AINotificationToast />

                {/* Top Command Banner */}
                <header className="px-6 py-5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-sm sticky top-0 z-20">
                    <div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white capitalize flex items-center gap-2">
                            {activeTab === "overview" && "📊 Admin Dashboard Overview"}
                            {activeTab === "incidents" && "📋 Incident Management & Controls"}
                            {activeTab === "duplicates" && "👯 Duplicate Report Alerts"}
                            {activeTab === "fake-alerts" && "⚠️ Fake Report Alerts"}
                            {activeTab === "ai-intelligence" && "🤖 AI Intelligence & Risk Analytics"}
                            {activeTab === "users" && "👥 User & Access Management"}
                            {activeTab === "analytics" && "📈 Platform Analytics & Trends"}
                        </h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                            Real-time safety command center • Managed by {user.name || "Admin"}
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="hidden sm:inline-flex px-3 py-1 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-extrabold text-[11px] rounded-full border border-emerald-300 dark:border-emerald-800">
                            🟢 Live Socket Feed Active
                        </span>
                    </div>
                </header>

                {/* Tab Views */}
                <main className="p-4 sm:p-6 lg:p-8 space-y-8 flex-1">
                    {/* High Risk Alert Banner (Appears globally across overview/incidents) */}
                    {(activeTab === "overview" || activeTab === "incidents") && (
                        <HighRiskAlert reports={reports} />
                    )}

                    {/* OVERVIEW TAB */}
                    {activeTab === "overview" && (
                        <div className="space-y-8 animate-fade-in">
                            <DashboardStats statistics={statistics} />
                            <AIDashboardBanner />

                            {/* Incident Map Section */}
                            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl">
                                <IncidentMapSection />
                            </div>

                            {/* Overview Recent Incident Table */}
                            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-7 rounded-full bg-blue-600"></div>
                                        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                            📋 Recent Reported Incidents
                                        </h2>
                                    </div>
                                    <button
                                        onClick={() => setActiveTab("incidents")}
                                        className="text-xs font-extrabold text-blue-600 dark:text-cyan-400 hover:underline"
                                    >
                                        View All Incidents →
                                    </button>
                                </div>

                                <ReportsTable
                                    reports={reports.slice(0, 5)}
                                    updateReportStatus={(id, status) => updateReport(id, status)}
                                    rejectReport={(id) => updateReport(id, "Rejected", "Rejected by admin")}
                                    setSelectedReport={setSelectedReport}
                                />
                            </div>
                        </div>
                    )}

                    {/* INCIDENTS MANAGEMENT TAB */}
                    {activeTab === "incidents" && (
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-fade-in">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-7 rounded-full bg-emerald-600"></div>
                                    <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                        📋 Incident Management & Controls
                                    </h2>
                                </div>
                                <span className="text-xs font-bold text-slate-500">
                                    Showing {reports.length} of {allReports.length} incidents
                                </span>
                            </div>

                            <AISmartFilter
                                searchTerm={searchTerm}
                                setSearchTerm={setSearchTerm}
                                categoryFilter={categoryFilter}
                                setCategoryFilter={setCategoryFilter}
                                priorityFilter={priorityFilter}
                                setPriorityFilter={setPriorityFilter}
                                riskFilter={riskFilter}
                                setRiskFilter={setRiskFilter}
                                verificationFilter={verificationFilter}
                                setVerificationFilter={setVerificationFilter}
                                statusFilter={statusFilter}
                                setStatusFilter={setStatusFilter}
                                sortBy={sortBy}
                                setSortBy={setSortBy}
                                clearFilters={clearFilters}
                            />

                            <AIExportButtons reports={reports} />

                            <ReportsTable
                                reports={reports}
                                updateReportStatus={(id, status) => updateReport(id, status)}
                                rejectReport={(id) => updateReport(id, "Rejected", "Rejected by admin")}
                                setSelectedReport={setSelectedReport}
                            />
                        </div>
                    )}

                    {/* DUPLICATE REPORT ALERTS TAB */}
                    {activeTab === "duplicates" && (
                        <div className="space-y-6 animate-fade-in">
                            <DuplicateReportAlert reports={allReports} isFullPage={true} />
                        </div>
                    )}

                    {/* FAKE REPORT ALERTS TAB */}
                    {activeTab === "fake-alerts" && (
                        <div className="space-y-6 animate-fade-in">
                            <FakeReportAlert reports={allReports} isFullPage={true} />
                        </div>
                    )}

                    {/* AI INTELLIGENCE TAB */}
                    {activeTab === "ai-intelligence" && (
                        <div className="space-y-6 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl animate-fade-in">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-7 rounded-full bg-blue-600"></div>
                                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                    🤖 AI Intelligence & Risk Analytics
                                </h2>
                            </div>

                            <AISummaryCards reports={allReports} />
                            <AIRiskDistributionChart reports={allReports} />
                            <AdminAIInsightsCard reports={allReports} />
                        </div>
                    )}

                    {/* USER MANAGEMENT TAB */}
                    {activeTab === "users" && (
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-fade-in">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-7 rounded-full bg-purple-600"></div>
                                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                    👥 User & Access Management
                                </h2>
                            </div>

                            <UsersTable
                                users={users}
                                changeRole={async (id, role) => {
                                    await changeUserRole(id, role === "admin" ? "user" : "admin");
                                    loadData();
                                }}
                                deleteUser={async (id) => {
                                    await removeUser(id);
                                    loadData();
                                }}
                            />
                        </div>
                    )}

                    {/* ANALYTICS TAB */}
                    {activeTab === "analytics" && (
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-fade-in">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-7 rounded-full bg-amber-600"></div>
                                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                    📊 Platform Analytics & Trends
                                </h2>
                            </div>

                            <Analytics statistics={statistics} />
                            <AIAnalyticsDashboard />
                        </div>
                    )}
                </main>
            </div>

            {/* Modal Dialog */}
            {selectedReport && (
                <ReportDetailsModal
                    report={selectedReport}
                    closeModal={() => setSelectedReport(null)}
                />
            )}
        </div>
    );
}

export default AdminDashboard;