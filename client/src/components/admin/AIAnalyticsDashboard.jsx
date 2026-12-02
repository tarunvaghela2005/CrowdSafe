import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import {
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import { getAIAnalytics } from "../../services/adminService";




const COLORS = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#3b82f6",
    "#8b5cf6"
];

function AIAnalyticsDashboard() {
    const { t } = useTranslation();

    const [analytics, setAnalytics] = useState(null);

    useEffect(() => {

        const fetchAnalytics = async () => {

            try {

                const res = await getAIAnalytics();

                setAnalytics(
                    res.data.data
                );

            } catch (error) {

                console.error(error);

            }

        };

        fetchAnalytics();

    }, []);

    if (!analytics) {

        return (
            <div className="bg-white rounded-xl shadow-lg p-6 mt-8 text-center">
                {t("loadingAIAnalytics")}
            </div>
        );

    }

    const riskData = [
        {
            name: t("high"),
            value: analytics.highRisk
        },
        {
            name: t("medium"),
            value: analytics.mediumRisk
        },
        {
            name: t("low"),
            value: analytics.lowRisk
        }
    ];

    const categoryData =
        Object.entries(
            analytics.categoryDistribution
        ).map(
            ([name, value]) => ({
                name,
                value
            })
        );

    const priorityData =
        Object.entries(
            analytics.priorityDistribution
        ).map(
            ([name, value]) => ({
                name,
                value
            })
        );

    const genuineData = [
        {
            name: t("genuine"),
            value: analytics.genuineReports
        },
        {
            name: t("suspicious"),
            value: analytics.suspiciousReports
        }
    ];

    return (

        <div className="mt-10">

            <h2 className="text-3xl font-bold mb-6">
                🤖 {t("aiAnalyticsDashboard")}
            </h2>

            {/* Summary Cards */}

            <div className="grid md:grid-cols-4 gap-6 mb-8">

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h3 className="text-gray-500">
                        {t("aiReports")}
                    </h3>

                    <p className="text-4xl font-bold mt-2 text-blue-600">
                        {analytics.totalAIReports}
                    </p>

                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h3 className="text-gray-500">
                        {t("highRisk")}
                    </h3>

                    <p className="text-4xl font-bold mt-2 text-red-600">
                        {analytics.highRisk}
                    </p>

                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h3 className="text-gray-500">
                        {t("averageConfidence")}
                    </h3>

                    <p className="text-4xl font-bold mt-2 text-green-600">
                        {analytics.averageConfidence}%
                    </p>

                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h3 className="text-gray-500">
                        {t("genuineReports")}
                    </h3>

                    <p className="text-4xl font-bold mt-2 text-purple-600">
                        {analytics.genuineReports}
                    </p>

                </div>

            </div>

            {/* Charts */}

            <div className="grid lg:grid-cols-2 gap-8">

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h3 className="text-xl font-semibold mb-4">
                        📈 {t("aiRiskDistribution")}
                    </h3>

                    <ResponsiveContainer
                        width="100%"
                        height={300}
                    >

                        <PieChart>

                            <Pie
                                data={riskData}
                                dataKey="value"
                                outerRadius={110}
                                label
                            >

                                {
                                    riskData.map(
                                        (_, index) => (

                                            <Cell
                                                key={index}
                                                fill={COLORS[index]}
                                            />

                                        )
                                    )
                                }

                            </Pie>

                            <Tooltip />

                            <Legend />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h3 className="text-xl font-semibold mb-4">
                        🥧 {t("genuineVsSuspicious")}
                    </h3>


                    {
                        analytics.genuineReports === 0 &&
                            analytics.suspiciousReports === 0 ? (

                            <div className="h-[300px] flex items-center justify-center text-gray-500">
                                {t("noAIVerificationData")}
                            </div>

                        ) : (

                            <ResponsiveContainer
                                width="100%"
                                height={300}
                            >

                                <PieChart>

                                    <Pie
                                        data={genuineData}
                                        dataKey="value"
                                        outerRadius={110}
                                        label
                                    >

                                        {
                                            genuineData.map(
                                                (_, index) => (

                                                    <Cell
                                                        key={index}
                                                        fill={
                                                            index === 0
                                                                ? "#22c55e"
                                                                : "#ef4444"
                                                        }
                                                    />

                                                )
                                            )
                                        }

                                    </Pie>

                                    <Tooltip />

                                    <Legend />

                                </PieChart>

                            </ResponsiveContainer>

                        )
                    }


                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h3 className="text-xl font-semibold mb-4">
                        📊 {t("aiCategoryDistribution")}
                    </h3>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <BarChart
                            data={categoryData}
                        >

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Legend />

                            <Bar
                                dataKey="value"
                                fill="#3b82f6"
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">

                    <h3 className="text-xl font-semibold mb-4">
                        🚨 {t("priorityDistribution")}
                    </h3>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <BarChart
                            data={priorityData}
                        >

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Legend />

                            <Bar
                                dataKey="value"
                                fill="#ef4444"
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </div>

    );

}

export default AIAnalyticsDashboard;