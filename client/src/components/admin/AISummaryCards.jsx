import { useTranslation } from "react-i18next";

function AISummaryCards({ reports }) {

    const { t } = useTranslation();

    const totalReports = reports.length;

    const highRiskReports = reports.filter(
        report => (report.aiAnalysis?.riskScore || 0) >= 70
    ).length;

    const genuineReports = reports.filter(
        report => report.aiAnalysis?.isFake === false
    ).length;

    const averageConfidence =
        totalReports > 0
            ? Math.round(

                reports.reduce(

                    (sum, report) =>
                        sum + (report.aiAnalysis?.confidence || 0),

                    0

                ) / totalReports

            )
            : 0;

    const cards = [

        {
            title: t("aiReports"),
            value: totalReports,
            icon: "📄",
            bg: "bg-blue-100",
            text: "text-blue-700"
        },

        {
            title: t("highRisk"),
            value: highRiskReports,
            icon: "🔥",
            bg: "bg-red-100",
            text: "text-red-700"
        },

        {
            title: t("genuineReports"),
            value: genuineReports,
            icon: "🟢",
            bg: "bg-green-100",
            text: "text-green-700"
        },

        {
            title: t("averageConfidence"),
            value: `${averageConfidence}%`,
            icon: "🤖",
            bg: "bg-purple-100",
            text: "text-purple-700"
        }

    ];

    return (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

            {

                cards.map((card, index) => (

                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                    >

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-gray-500 text-sm font-medium">
                                    {card.title}
                                </p>

                                <h2 className={`text-3xl font-bold mt-2 ${card.text}`}>
                                    {card.value}
                                </h2>

                            </div>

                            <div
                                className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl ${card.bg}`}
                            >
                                {card.icon}
                            </div>

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default AISummaryCards;