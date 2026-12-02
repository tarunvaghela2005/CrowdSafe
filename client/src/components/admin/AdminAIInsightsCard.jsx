import { useTranslation } from "react-i18next";

function AdminAIInsightsCard({ reports }) {

    const { t } = useTranslation();

    if (!reports || reports.length === 0) {
        return null;
    }

    const totalReports = reports.length;

    const highRisk = reports.filter(
        report =>
            report.aiAnalysis?.riskScore >= 70
    ).length;

    const mediumRisk = reports.filter(
        report =>
            report.aiAnalysis?.riskScore >= 40 &&
            report.aiAnalysis?.riskScore < 70
    ).length;

    const lowRisk = reports.filter(
        report =>
            report.aiAnalysis?.riskScore < 40
    ).length;

    const fakeReports = reports.filter(
        report =>
            report.aiAnalysis?.fakeReportProbability === "High"
    ).length;

    const needsVerification = reports.filter(
        report =>
            report.aiAnalysis?.fakeReportProbability === "Medium"
    ).length;

    const duplicateReports = reports.filter(
        report =>
            report.aiAnalysis?.duplicate?.isDuplicate
    ).length;

    const averageConfidence = Math.round(

        reports.reduce(

            (sum, report) =>
                sum + (report.aiAnalysis?.confidence || 0),

            0

        ) / totalReports

    );

    return (

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

            <h2 className="text-2xl font-bold mb-6">
                🤖 {t("aiInsightsDashboard")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                <div className="bg-red-50 border border-red-200 rounded-xl p-5">

                    <p className="text-gray-500">
                        {t("highRisk")}
                    </p>

                    <h3 className="text-3xl font-bold text-red-600 mt-2">
                        {highRisk}
                    </h3>

                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5">

                    <p className="text-gray-500">
                        {t("mediumRisk")}
                    </p>

                    <h3 className="text-3xl font-bold text-yellow-600 mt-2">
                        {mediumRisk}
                    </h3>

                </div>

                <div className="bg-green-50 border border-green-200 rounded-xl p-5">

                    <p className="text-gray-500">
                        {t("lowRisk")}
                    </p>

                    <h3 className="text-3xl font-bold text-green-600 mt-2">
                        {lowRisk}
                    </h3>

                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">

                    <p className="text-gray-500">
                        {t("averageAIConfidence")}
                    </p>

                    <h3 className="text-3xl font-bold text-blue-600 mt-2">
                        {averageConfidence}%
                    </h3>

                </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

                <div className="bg-red-100 rounded-xl p-5">

                    <p className="font-semibold">
                        🔴 {t("possibleFakeReports")}
                    </p>

                    <p className="text-4xl font-bold mt-3 text-red-600">
                        {fakeReports}
                    </p>

                </div>

                <div className="bg-yellow-100 rounded-xl p-5">

                    <p className="font-semibold">
                        🟡 {t("needsVerification")}
                    </p>

                    <p className="text-4xl font-bold mt-3 text-yellow-700">
                        {needsVerification}
                    </p>

                </div>

                <div className="bg-purple-100 rounded-xl p-5">

                    <p className="font-semibold">
                        📄 {t("duplicateReports")}
                    </p>

                    <p className="text-4xl font-bold mt-3 text-purple-700">
                        {duplicateReports}
                    </p>

                </div>

            </div>

        </div>

    );

}

export default AdminAIInsightsCard;