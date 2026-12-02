import { useTranslation } from "react-i18next";

function FakeReportAlert({ reports, isFullPage = false }) {
    const { t } = useTranslation();

    const categoryMap = {
        "Fire Emergency": t("fireEmergency"),
        "Natural Disaster": t("naturalDisaster"),
        Crime: t("crime"),
        "Medical Emergency": t("medicalEmergency"),
        "Road Accident": t("roadAccident")
    };

    const fakeReports = reports.filter(
        (report) => report.aiAnalysis?.isFake === true
    );

    if (fakeReports.length === 0) {
        if (!isFullPage) return null;
        return (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl text-center space-y-3">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 rounded-2xl flex items-center justify-center text-3xl mx-auto">
                    🛡️
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    No Suspicious / Fake Reports
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">
                    All current incident submissions have passed Gemini AI verification checks cleanly. Suspicious reports will be flagged here immediately.
                </p>
            </div>
        );
    }

    return (
        <div className="bg-red-500/10 border-l-4 border-red-600 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-extrabold text-red-700 dark:text-red-300 flex items-center gap-2">
                        🚫 {t("fakeReportAlert")}
                    </h2>
                    <p className="text-xs text-red-600 dark:text-red-400 mt-1 font-medium">
                        {fakeReports.length} {t("fakeReportsDetected")}
                    </p>
                </div>
                <span className="px-3 py-1 bg-red-600 text-white rounded-full text-xs font-black shadow-sm">
                    {fakeReports.length} Flagged
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fakeReports.map((report) => (
                    <div
                        key={report._id}
                        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3 hover:border-red-400 transition"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                                    {report.title}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {categoryMap[report.aiAnalysis?.category] || report.aiAnalysis?.category}
                                </p>
                            </div>

                            <span className="px-2.5 py-1 bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 rounded-full text-[10px] font-extrabold">
                                {t("suspicious")}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="bg-red-50 dark:bg-red-950/30 p-2.5 rounded-xl">
                                <p className="text-[10px] text-slate-500 dark:text-slate-400">{t("fakeProbability")}</p>
                                <p className="text-base font-extrabold text-red-600 dark:text-red-400">
                                    {report.aiAnalysis?.fakeProbability ?? 0}%
                                </p>
                            </div>

                            <div className="bg-blue-50 dark:bg-blue-950/30 p-2.5 rounded-xl">
                                <p className="text-[10px] text-slate-500 dark:text-slate-400">{t("aiConfidence")}</p>
                                <p className="text-base font-extrabold text-blue-600 dark:text-cyan-400">
                                    {report.aiAnalysis?.confidence ?? 0}%
                                </p>
                            </div>
                        </div>

                        <p className="text-[11px] text-red-600 dark:text-red-300 font-medium">
                            ⚠️ {t("fakeReportWarning")}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FakeReportAlert;