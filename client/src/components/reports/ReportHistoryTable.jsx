import { useEffect, useState } from "react";
import { getUserReports } from "../../services/reportService";

function ReportHistoryTable() {

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    // ==========================
    // Fetch Reports
    // ==========================
    const fetchReports = async () => {

        try {

            const response = await getUserReports();

            console.log("API Response:", response.data);

            setReports(response.data.data);

        } catch (error) {

            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Failed to load reports."
            );

        } finally {

            setLoading(false);

        }

    };

    // ==========================
    // Load Reports
    // ==========================

    useEffect(() => {

        fetchReports();

    }, []);

    if (loading) {

        return (

            <h2 className="text-center text-xl font-semibold">
                Loading...
            </h2>

        );

    }

    return (

        <div className="bg-white shadow rounded-lg p-6">

            {message && (

                <p className="text-red-500 text-center mb-4">

                    {message}

                </p>

            )}

            {reports.length === 0 ? (

                <p className="text-center text-gray-500">
                    No reports found.
                </p>

            ) : (

                <div className="overflow-x-auto">

                    <table className="min-w-full border border-gray-300">

                        <thead className="bg-gray-100">

                            <tr>

                                <th className="border p-3 text-left">
                                    Title
                                </th>

                                <th className="border p-3 text-left">
                                    Category
                                </th>

                                <th className="border p-3 text-left">
                                    Status
                                </th>

                                <th className="border p-3 text-left">
                                    Description
                                </th>

                                <th className="border p-3 text-left">
                                    Date
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {reports.map((report) => (

                                <tr
                                    key={report._id}
                                    className="hover:bg-gray-50"
                                >

                                    <td className="border p-3">
                                        {report.title}
                                    </td>

                                    <td className="border p-3">
                                        {report.category?.name || "-"}
                                    </td>

                                    <td className="border p-3">
                                        {report.status}
                                    </td>

                                    <td className="border p-3">
                                        {report.description}
                                    </td>

                                    <td className="border p-3">
                                        {new Date(
                                            report.createdAt
                                        ).toLocaleString()}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>

    );

}

export default ReportHistoryTable;