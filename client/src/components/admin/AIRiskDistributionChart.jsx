import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import { useTranslation } from "react-i18next";

function AIRiskDistributionChart({ reports }) {

    const { t } = useTranslation();

    const highRisk = reports.filter(
        report => (report.aiAnalysis?.riskScore || 0) >= 70
    ).length;

    const mediumRisk = reports.filter(report => {
        const score = report.aiAnalysis?.riskScore || 0;
        return score >= 40 && score < 70;
    }).length;

    const lowRisk = reports.filter(
        report => (report.aiAnalysis?.riskScore || 0) < 40
    ).length;

    const data = [
        {
            name: t("highRisk"),
            value: highRisk
        },
        {
            name: t("mediumRisk"),
            value: mediumRisk
        },
        {
            name: t("lowRisk"),
            value: lowRisk
        }
    ];

    const COLORS = [
        "#EF4444",
        "#F59E0B",
        "#22C55E"
    ];

    return (

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

            <div className="mb-6">

                <h2 className="text-2xl font-bold text-gray-800">
                    📊 {t("aiRiskDistribution")}
                </h2>

                <p className="text-gray-500 mt-1">
                    {t("riskDistributionDescription")}
                </p>

            </div>

            {
                reports.length === 0 ? (

                    <div className="h-80 flex items-center justify-center">

                        <p className="text-gray-500">
                            {t("noReportsAvailable")}
                        </p>

                    </div>

                ) : (

                    <ResponsiveContainer
                        width="100%"
                        height={350}
                    >

                        <PieChart>

                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={120}
                                innerRadius={60}
                                label
                            >

                                {
                                    data.map((entry, index) => (

                                        <Cell
                                            key={index}
                                            fill={COLORS[index]}
                                        />

                                    ))
                                }

                            </Pie>

                            <Tooltip />

                            <Legend />

                        </PieChart>

                    </ResponsiveContainer>

                )
            }

        </div>

    );

}

export default AIRiskDistributionChart;