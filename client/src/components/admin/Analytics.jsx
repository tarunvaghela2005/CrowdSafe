import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend
} from "recharts";

import { useTranslation } from "react-i18next";


function Analytics({
    statistics
}) {

    const { t } = useTranslation();


    const data = [
        {
            name: t("pending"),
            value: statistics.pendingReports || 0
        },
        {
            name: t("verified"),
            value: statistics.verifiedReports || 0
        },
        {
            name: t("resolved"),
            value: statistics.resolvedReports || 0
        }
    ];


    const COLORS = [
        "#facc15",
        "#22c55e",
        "#3b82f6"
    ];


    return (

        <div className="bg-white rounded-2xl shadow p-6">

            <h2 className="text-2xl font-bold mb-6">
                📈 {t("analytics")}
            </h2>


            <PieChart width={400} height={300}>

                <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                >

                    {data.map((entry, index) => (
                        <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index]}
                        />
                    ))}

                </Pie>

                <Tooltip />

                <Legend />

            </PieChart>


        </div>

    );

}


export default Analytics;