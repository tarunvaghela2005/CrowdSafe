import { useTranslation } from "react-i18next";

function ReportsTable({
    reports,
    updateReportStatus,
    rejectReport,
    setSelectedReport
}) {

    const { t } = useTranslation();

    return (

        <div>

            <h2 className="text-2xl font-bold mb-4">
                📋 {t("recentReports")}
            </h2>


            <div className="bg-white rounded-xl shadow-lg overflow-hidden">

                <div className="overflow-x-auto">

                    <table className="w-full bg-white">

                        <thead className="bg-gray-100">

                            <tr className="text-left">

                                <th className="p-4">{t("title")}</th>
                                <th className="p-4">{t("category")}</th>
                                <th className="p-4">{t("user")}</th>
                                <th className="p-4">{t("status")}</th>
                                <th className="p-4">{t("priority")}</th>
                                <th className="p-4">{t("aiRisk")}</th>
                                <th className="p-4">{t("date")}</th>
                                <th className="p-4">{t("actions")}</th>

                            </tr>

                        </thead>


                        <tbody>

                            {
                                reports.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan="8"
                                            className="text-center p-5"
                                        >
                                            {t("noReportsFound")}
                                        </td>

                                    </tr>


                                ) : (

                                    reports.map(report => (

                                        <tr
                                            key={report._id}
                                            className={`border-b hover:bg-gray-50 ${(report.aiAnalysis?.riskScore || 0) >= 90
                                                ? "bg-red-50"
                                                : (report.aiAnalysis?.riskScore || 0) >= 70
                                                    ? "bg-orange-50"
                                                    : ""
                                                }`}
                                        >

                                            <td className="p-4">
                                                {report.title}
                                            </td>


                                            <td className="p-4">
                                                {report.category?.name}
                                            </td>


                                            <td className="p-4">
                                                {report.reportedBy?.name}
                                            </td>


                                            <td className="p-4">

                                                <span
                                                    className={
                                                        report.status === "Pending"
                                                            ? "bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full"
                                                            : report.status === "Verified"
                                                                ? "bg-green-100 text-green-700 px-3 py-1 rounded-full"
                                                                : report.status === "Rejected"
                                                                    ? "bg-red-100 text-red-700 px-3 py-1 rounded-full"
                                                                    : "bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
                                                    }
                                                >

                                                    {t(report.status.toLowerCase())}

                                                </span>

                                            </td>


                                            <td className="p-4">

                                                <span
                                                    className={`px-3 py-1 rounded-full text-white font-semibold ${report.aiAnalysis?.priority === "Critical"
                                                        ? "bg-red-600"
                                                        : report.aiAnalysis?.priority === "High"
                                                            ? "bg-orange-500"
                                                            : report.aiAnalysis?.priority === "Medium"
                                                                ? "bg-yellow-500"
                                                                : "bg-green-600"
                                                        }`}
                                                >
                                                    {t(
                                                        (
                                                            report.aiAnalysis?.priority ||
                                                            report.priority
                                                        ).toLowerCase()
                                                    )}
                                                </span>

                                            </td>


                                            <td className="p-4">

                                                <span
                                                    className={`px-3 py-1 rounded-full font-semibold text-white ${(report.aiAnalysis?.riskScore || 0) >= 90
                                                        ? "bg-red-600"
                                                        : (report.aiAnalysis?.riskScore || 0) >= 70
                                                            ? "bg-orange-500"
                                                            : (report.aiAnalysis?.riskScore || 0) >= 40
                                                                ? "bg-yellow-500"
                                                                : "bg-green-600"
                                                        }`}
                                                >
                                                    {(report.aiAnalysis?.riskScore ?? 0)}%
                                                </span>

                                            </td>


                                            <td className="p-4">

                                                {
                                                    new Date(
                                                        report.createdAt
                                                    ).toLocaleString()
                                                }

                                            </td>


                                            <td className="p-4">

                                                <div className="flex gap-2">


                                                    {
                                                        report.status === "Pending" &&

                                                        <>

                                                            <button
                                                                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                                                                onClick={() =>
                                                                    updateReportStatus(
                                                                        report._id,
                                                                        "Verified"
                                                                    )
                                                                }
                                                            >
                                                                ✅ {t("verify")}
                                                            </button>


                                                            <button
                                                                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                                                                onClick={() =>
                                                                    rejectReport(
                                                                        report._id
                                                                    )
                                                                }
                                                            >
                                                                ❌ {t("reject")}
                                                            </button>

                                                        </>
                                                    }


                                                    {
                                                        report.status === "Verified" &&

                                                        <button
                                                            className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700"
                                                            onClick={() =>
                                                                updateReportStatus(
                                                                    report._id,
                                                                    "Resolved"
                                                                )
                                                            }
                                                        >
                                                            ✅ {t("resolve")}
                                                        </button>

                                                    }


                                                    <button
                                                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                                                        onClick={() =>
                                                            setSelectedReport(
                                                                report
                                                            )
                                                        }
                                                    >
                                                        👁 {t("view")}
                                                    </button>


                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                )

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default ReportsTable;