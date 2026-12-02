import { useTranslation } from "react-i18next";

function DashboardStats({ statistics }) {
    const { t } = useTranslation();

    const statsConfig = [
        {
            title: t("totalReports"),
            value: statistics.totalReports || 0,
            icon: "📋",
            gradient: "from-blue-600 to-indigo-600",
            bgLight: "bg-blue-50/80 dark:bg-blue-950/40 border-blue-200 dark:border-blue-900",
            textColor: "text-blue-700 dark:text-blue-300"
        },
        {
            title: t("pending"),
            value: statistics.pendingReports || 0,
            icon: "⏳",
            gradient: "from-amber-500 to-orange-500",
            bgLight: "bg-amber-50/80 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900",
            textColor: "text-amber-700 dark:text-amber-300"
        },
        {
            title: t("verified"),
            value: statistics.verifiedReports || 0,
            icon: "✅",
            gradient: "from-emerald-500 to-teal-600",
            bgLight: "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900",
            textColor: "text-emerald-700 dark:text-emerald-300"
        },
        {
            title: t("resolved"),
            value: statistics.resolvedReports || 0,
            icon: "🎉",
            gradient: "from-purple-600 to-indigo-600",
            bgLight: "bg-purple-50/80 dark:bg-purple-950/40 border-purple-200 dark:border-purple-900",
            textColor: "text-purple-700 dark:text-purple-300"
        }
    ];

    return (
        <div>
            <div className="flex items-center gap-3 mb-6">
                <div className="w-1.5 h-8 rounded-full bg-blue-600"></div>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    📊 {t("dashboardStatistics")}
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {statsConfig.map((stat, idx) => (
                    <div
                        key={idx}
                        className={`p-6 rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${stat.bgLight}`}
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {stat.title}
                            </span>
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} text-white flex items-center justify-center text-lg shadow-md`}>
                                {stat.icon}
                            </div>
                        </div>

                        <h3 className={`text-3xl font-extrabold mt-4 ${stat.textColor}`}>
                            {stat.value}
                        </h3>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default DashboardStats;