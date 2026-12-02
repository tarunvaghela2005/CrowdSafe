export const exportReportsToCSV = (reports) => {

    if (!reports || reports.length === 0) {
        alert("No reports available to export.");
        return;
    }

    const csvData = reports.map((report) => ({
        Title: report.title || "",
        Description: report.description || "",
        Category: report.aiAnalysis?.category || "",
        Priority: report.aiAnalysis?.priority || "",
        RiskScore: report.aiAnalysis?.riskScore || 0,
        Confidence: report.aiAnalysis?.confidence || 0,
        Verification:
            report.aiAnalysis?.isFake === true
                ? "Suspicious"
                : "Genuine",
        Status: report.status || "",
        Date: report.createdAt
            ? new Date(report.createdAt).toLocaleString()
            : "",
    }));

    const headers = Object.keys(csvData[0]);

    const csvRows = [
        headers.join(","),
        ...csvData.map((row) =>
            headers
                .map((header) => `"${String(row[header]).replace(/"/g, '""')}"`)
                .join(",")
        ),
    ];

    const csvContent = csvRows.join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "AI_Reports.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
};