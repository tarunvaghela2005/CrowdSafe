import { exportReportsToCSV } from "../../utils/exportCSV";
import { exportReportsToPDF } from "../../utils/exportPDF";
import { exportAnalyticsPDF } from "../../utils/exportAnalyticsPDF";

function AIExportButtons({ reports }) {

    return (

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                <div className="flex flex-wrap gap-3">

                    <button
                        onClick={() => exportReportsToCSV(reports)}
                        className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                        📄 Export CSV
                    </button>

                    <button
                        onClick={() => exportReportsToPDF(reports)}
                        className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                        📑 Export PDF
                    </button>

                    <button
                        onClick={() => exportAnalyticsPDF(reports)}
                        className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        📊 Export Analytics
                    </button>

                </div>

            </div>

        </div>

    );

}

export default AIExportButtons;