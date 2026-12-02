import { useTranslation } from "react-i18next";

function DuplicateReportAlert({ reports, isFullPage = false }) {
    const { t } = useTranslation();

    const priorityMap = {
        critical: t("critical"),
        high: t("high"),
        medium: t("medium"),
        low: t("low")
    };

    const categoryMap = {
        "Fire Emergency": t("fireEmergency"),
        "Natural Disaster": t("naturalDisaster"),
        Crime: t("crime"),
        "Medical Emergency": t("medicalEmergency"),
        "Road Accident": t("roadAccident")
    };

    const duplicateReports = reports.filter(
        (report) => report.aiAnalysis?.duplicate?.isDuplicate === true
    );

    if (duplicateReports.length === 0) {
        if (!isFullPage) return null;
        return (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl text-center space-y-3">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 rounded-2xl flex items-center justify-center text-3xl mx-auto">
                    ✓
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    No Duplicate Incident Alerts
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">
                    All incoming reports in the system are currently unique. AI similarity algorithms will automatically flag duplicates here when reported.
                </p>
            </div>
        );
    }

    return (
        <div className="bg-amber-500/10 border-l-4 border-amber-500 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-extrabold text-amber-700 dark:text-amber-300 flex items-center gap-2">
                        ⚠️ {t("duplicateReportAlert")}
                    </h2>
                    <p className="text-xs text-amber-600 dark:text-amber-400 mt-1 font-medium">
                        {duplicateReports.length} {t("duplicateReportsDetected")}
                    </p>
                </div>
                <span className="px-3 py-1 bg-amber-500 text-white rounded-full text-xs font-black shadow-sm">
                    {duplicateReports.length} Duplicates
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {duplicateReports.map((report) => (
                    <div
                        key={report._id}
                        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-2 hover:border-amber-400 transition"
                    >
                        <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                            {report.title}
                        </h3>

                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            {categoryMap[report.aiAnalysis?.category] || report.aiAnalysis?.category}
                        </p>

                        <div className="pt-2 flex items-center gap-3 text-xs flex-wrap border-t border-slate-100 dark:border-slate-800">
                            <span className="font-bold text-red-600 dark:text-red-400">
                                {t("similarity")}: {report.aiAnalysis?.duplicate?.similarity ?? 0}%
                            </span>

                            <span className="font-bold text-amber-600 dark:text-amber-400">
                                {t("priority")}: {priorityMap[report.aiAnalysis?.priority?.toLowerCase()] || report.aiAnalysis?.priority}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default DuplicateReportAlert;