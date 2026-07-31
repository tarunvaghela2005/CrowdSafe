const Report = require("../models/Report");

const STOP_WORDS = [
    "is",
    "the",
    "a",
    "an",
    "by",
    "to",
    "of",
    "and",
    "with",
    "near",
    "nearby",
    "at",
    "on",
    "in"
];

const detectDuplicate = async (title, description) => {

    // Fetch only active reports
    const reports = await Report.find({
        status: {
            $in: ["Pending", "Verified"]
        }
    })
        .populate("category")
        .populate("reportedBy");

    if (!reports.length) {

        return {
            isDuplicate: false
        };

    }

    // Normalize input
    const inputText = `${title} ${description}`
        .toLowerCase()
        .replace(/[^\w\s]/g, "");

    const inputWords = [
        ...new Set(
            inputText
                .split(/\s+/)
                .filter(word =>
                    word &&
                    !STOP_WORDS.includes(word)
                )
        )
    ];

    let bestMatch = null;

    let highestScore = 0;

    for (const report of reports) {

        const reportText = `${report.title} ${report.description}`
            .toLowerCase()
            .replace(/[^\w\s]/g, "");

        const reportWords = [
            ...new Set(
                reportText
                    .split(/\s+/)
                    .filter(word =>
                        word &&
                        !STOP_WORDS.includes(word)
                    )
            )
        ];

        const commonWords = inputWords.filter(word =>
            reportWords.includes(word)
        );

        const similarity = Math.round(
            (commonWords.length /
                Math.min(
                    inputWords.length,
                    reportWords.length
                )) * 100
        );

        if (similarity > highestScore) {

            highestScore = similarity;

            bestMatch = report;

        }

    }

    // Duplicate found
    if (highestScore >= 70) {

        return {

            isDuplicate: true,

            similarity: highestScore,

            reportId: bestMatch._id,

            title: bestMatch.title,

            status: bestMatch.status,

            category: bestMatch.category?.name,

            reportedBy: bestMatch.reportedBy?.name,

            createdAt: bestMatch.createdAt

        };

    }

    return {

        isDuplicate: false,

        similarity: highestScore

    };

};

module.exports = detectDuplicate;