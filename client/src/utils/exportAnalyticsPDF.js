import jsPDF from "jspdf";

export const exportAnalyticsPDF = (reports) => {

    const doc = new jsPDF();

    const totalReports = reports.length;

    const highRisk = reports.filter(
        r => (r.aiAnalysis?.riskScore || 0) >= 70
    ).length;

    const mediumRisk = reports.filter(
        r => {
            const score = r.aiAnalysis?.riskScore || 0;
            return score >= 40 && score < 70;
        }
    ).length;

    const lowRisk = reports.filter(
        r => (r.aiAnalysis?.riskScore || 0) < 40
    ).length;

    const genuine = reports.filter(
        r => r.aiAnalysis?.isFake === false
    ).length;

    const suspicious = reports.filter(
        r => r.aiAnalysis?.isFake === true
    ).length;

    const avgConfidence =
        totalReports === 0
            ? 0
            : (
                reports.reduce(
                    (sum, report) =>
                        sum + (report.aiAnalysis?.confidence || 0),
                    0
                ) / totalReports
            ).toFixed(2);

    doc.setFontSize(20);
    doc.text("CrowdSafe AI Analytics Summary", 20, 20);

    doc.setFontSize(12);

    let y = 40;

    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, y);

    y += 15;

    doc.text(`Total Reports : ${totalReports}`, 20, y);
    y += 10;

    doc.text(`High Risk : ${highRisk}`, 20, y);
    y += 10;

    doc.text(`Medium Risk : ${mediumRisk}`, 20, y);
    y += 10;

    doc.text(`Low Risk : ${lowRisk}`, 20, y);
    y += 10;

    doc.text(`Genuine Reports : ${genuine}`, 20, y);
    y += 10;

    doc.text(`Suspicious Reports : ${suspicious}`, 20, y);
    y += 10;

    doc.text(`Average AI Confidence : ${avgConfidence}%`, 20, y);

    y += 20;

    doc.setFontSize(16);
    doc.text("AI Dashboard Summary", 20, y);

    y += 12;

    doc.setFontSize(11);

    doc.text(
        "This report summarizes the AI analysis performed by CrowdSafe.",
        20,
        y
    );

    y += 8;

    doc.text(
        "AI classified incident categories, calculated risk scores,",
        20,
        y
    );

    y += 8;

    doc.text(
        "predicted report authenticity, and assigned priorities.",
        20,
        y
    );

    y += 8;

    doc.text(
        "The analytics help administrators quickly identify",
        20,
        y
    );

    y += 8;

    doc.text(
        "critical incidents and suspicious reports.",
        20,
        y
    );

    doc.save("CrowdSafe_AI_Analytics_Summary.pdf");

};