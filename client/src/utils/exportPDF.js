import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportReportsToPDF = (reports) => {

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("CrowdSafe AI Incident Report", 14, 18);

    doc.setFontSize(11);
    doc.text(
        `Generated: ${new Date().toLocaleString()}`,
        14,
        26
    );

    const tableColumn = [
        "Title",
        "Category",
        "Priority",
        "Risk",
        "Confidence",
        "Status"
    ];

    const tableRows = reports.map((report) => [

        report.title || "-",

        report.aiAnalysis?.category || "-",

        report.aiAnalysis?.priority || "-",

        `${report.aiAnalysis?.riskScore || 0}%`,

        `${report.aiAnalysis?.confidence || 0}%`,

        report.status || "-"

    ]);

    autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 35,
        styles: {
            fontSize: 9
        },
        headStyles: {
            fillColor: [37, 99, 235]
        }
    });

    doc.save("CrowdSafe_AI_Report.pdf");

};