import { useTranslation } from "react-i18next";

function HighRiskAlert({ reports }) {

    const { t } = useTranslation();

    const priorityMap = {
        critical: t("critical"),
        high: t("high"),
        medium: t("medium"),
        low: t("low")
    };

    const highRiskReports = reports.filter(
        (report) => (report.aiAnalysis?.riskScore || 0) >= 70
    );

    if (highRiskReports.length === 0) {
        return null;
    }

    return (

        <div className="bg-red-600 text-white rounded-xl shadow-lg p-5 border-l-8 border-red-900 animate-pulse">

            <h2 className="text-xl font-bold mb-3">
                🚨 {t("highRiskAlerts")}
            </h2>

            <div className="space-y-3">

                {highRiskReports.map((report) => {

                    console.log("Priority:", report.aiAnalysis?.priority);

                    return (

                        <div
                            key={report._id}
                            className="bg-red-700 rounded-lg p-4"
                        >

                            <p className="font-bold text-lg">
                                {report.title}
                            </p>

                            <p className="text-sm mt-1">
                                {report.aiAnalysis?.summary}
                            </p>

                            <div className="flex gap-5 mt-3 text-sm flex-wrap">

                                <span>
                                    🔥 {t("riskScore")}:{" "}
                                    {report.aiAnalysis?.riskScore}%
                                </span>

                                <span>
                                    ⚡ {t("priority")}:{" "}
                                    {
                                        priorityMap[
                                        report.aiAnalysis?.priority
                                            ?.toLowerCase()
                                        ] || report.aiAnalysis?.priority
                                    }
                                </span>

                                <span>
                                    📍 {t("location")}:{" "}
                                    {report.location?.address || t("unknown")}
                                </span>

                            </div>

                        </div>

                    );

                })}

            </div>

        </div>

    );

}

export default HighRiskAlert;