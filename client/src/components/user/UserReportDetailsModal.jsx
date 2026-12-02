import { useTranslation } from "react-i18next";
import ReportLocationMap from "../admin/ReportLocationMap";

function UserReportDetailsModal({ report, closeModal }) {

    const { t } = useTranslation();

    if (!report) return null;

    return (

        <div className="
            fixed
            inset-0
            bg-black/50
            flex
            items-center
            justify-center
            z-[9999]
            p-4
        ">

            <div className="
                bg-white
                w-full
                max-w-5xl
                rounded-2xl
                shadow-2xl
                max-h-[90vh]
                overflow-hidden
                flex
                flex-col
            ">

                {/* Header */}

                <div className="
                    flex
                    justify-between
                    items-center
                    border-b
                    p-6
                    shrink-0
                ">

                    <h2 className="text-2xl font-bold">
                        📄 {t("reportDetails")}
                    </h2>

                    <button
                        onClick={closeModal}
                        className="
                            text-3xl
                            text-gray-500
                            hover:text-red-600
                        "
                    >
                        ✖
                    </button>

                </div>


                {/* Scrollable Content */}

                <div className="
                    p-6
                    space-y-8
                    overflow-y-auto
                    flex-1
                ">

                    {/* Report Information */}

                    <div>

                        <h3 className="
                            text-xl
                            font-semibold
                            mb-4
                        ">
                            ℹ️ {t("reportInformation")}
                        </h3>


                        <div className="
                            grid
                            grid-cols-1
                            md:grid-cols-2
                            gap-6
                        ">

                            {/* Left */}

                            <div className="space-y-3">

                                <p>
                                    <strong>
                                        {t("title")}:
                                    </strong>{" "}
                                    {report.title}
                                </p>

                                <p>
                                    <strong>
                                        {t("description")}:
                                    </strong>{" "}
                                    {report.description}
                                </p>

                                <p>
                                    <strong>
                                        {t("category")}:
                                    </strong>{" "}
                                    {report.category?.name ||
                                        t("notAvailable")}
                                </p>

                                <p>
                                    <strong>
                                        {t("priority")}:
                                    </strong>{" "}
                                    {report.priority ||
                                        t("normal")}
                                </p>

                            </div>


                            {/* Right */}

                            <div className="space-y-3">

                                <p className="flex items-center gap-2">

                                    <strong>
                                        {t("status")}:
                                    </strong>

                                    <span
                                        className={`
                                            px-3
                                            py-1
                                            rounded-full
                                            text-sm
                                            font-medium

                                            ${report.status === "Pending"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : report.status === "Verified"
                                                    ? "bg-green-100 text-green-700"
                                                    : report.status === "Rejected"
                                                        ? "bg-red-100 text-red-700"
                                                        : "bg-blue-100 text-blue-700"
                                            }
                                        `}
                                    >

                                        {
                                            report.status === "Pending"
                                                ? t("pending")
                                                : report.status === "Verified"
                                                    ? t("verified")
                                                    : report.status === "Rejected"
                                                        ? t("rejected")
                                                        : t("resolved")
                                        }

                                    </span>

                                </p>


                                <p>
                                    <strong>
                                        {t("reportedBy")}:
                                    </strong>{" "}
                                    {report.reportedBy?.name ||
                                        t("unknown")}
                                </p>


                                <p>
                                    <strong>
                                        {t("date")}:
                                    </strong>{" "}
                                    {new Date(
                                        report.createdAt
                                    ).toLocaleString()}
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* AI Verification */}

                    {
                        report.aiAnalysis?.confidence !== undefined && (

                            <div>

                                <h3 className="
                                    text-xl
                                    font-semibold
                                    mb-4
                                ">
                                    🤖 {t("aiVerification")}
                                </h3>


                                <div className="
                                    bg-purple-50
                                    border
                                    border-purple-200
                                    rounded-xl
                                    p-5
                                ">

                                    <p>
                                        <strong>
                                            {t("aiCategory")}:
                                        </strong>{" "}
                                        {report.aiAnalysis.category ||
                                            t("notAvailable")}
                                    </p>


                                    <p className="mt-2">

                                        <strong>
                                            {t("aiPriority")}:
                                        </strong>{" "}

                                        {report.aiAnalysis.priority ||
                                            t("notAvailable")}

                                    </p>


                                    {/* Risk Score */}

                                    {
                                        report.aiAnalysis.riskScore !== undefined && (

                                            <div className="mt-5">

                                                <div className="
                                                    flex
                                                    justify-between
                                                    mb-2
                                                ">

                                                    <span className="font-semibold">
                                                        {t("aiRiskScore")}
                                                    </span>

                                                    <span>
                                                        {
                                                            report.aiAnalysis.riskScore
                                                        }%
                                                    </span>

                                                </div>


                                                <div className="
                                                    w-full
                                                    bg-gray-200
                                                    rounded-full
                                                    h-3
                                                ">

                                                    <div
                                                        className={`
                                                            h-3
                                                            rounded-full

                                                            ${report.aiAnalysis.riskScore >= 80
                                                                ? "bg-red-500"
                                                                : report.aiAnalysis.riskScore >= 60
                                                                    ? "bg-orange-500"
                                                                    : report.aiAnalysis.riskScore >= 40
                                                                        ? "bg-yellow-500"
                                                                        : "bg-green-500"
                                                            }
                                                        `}
                                                        style={{
                                                            width: `${report.aiAnalysis.riskScore}%`
                                                        }}
                                                    />

                                                </div>

                                            </div>

                                        )
                                    }


                                    {/* Confidence */}

                                    <div className="mt-5">

                                        <div className="
                                            flex
                                            justify-between
                                            mb-2
                                        ">

                                            <span className="font-semibold">
                                                {t("aiConfidenceScore")}
                                            </span>

                                            <span>
                                                {report.aiAnalysis.confidence}%
                                            </span>

                                        </div>


                                        <div className="
                                            w-full
                                            bg-gray-200
                                            rounded-full
                                            h-3
                                        ">

                                            <div
                                                className={`
                                                    h-3
                                                    rounded-full

                                                    ${report.aiAnalysis.confidence >= 80
                                                        ? "bg-green-500"
                                                        : report.aiAnalysis.confidence >= 50
                                                            ? "bg-yellow-500"
                                                            : "bg-red-500"
                                                    }
                                                `}
                                                style={{
                                                    width: `${report.aiAnalysis.confidence}%`
                                                }}
                                            />

                                        </div>

                                    </div>


                                    {/* Verification */}

                                    <div className="mt-5">

                                        {
                                            !report.aiAnalysis.fakeReportProbability ? (

                                                <span className="
                                                    bg-gray-100
                                                    text-gray-600
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    font-semibold
                                                ">
                                                    ⚪ {t("aiAnalysisNotAvailable")}
                                                </span>

                                            ) : report.aiAnalysis.fakeReportProbability === "Low" ? (

                                                <span className="
                                                    bg-green-100
                                                    text-green-700
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    font-semibold
                                                ">
                                                    🟢 {t("genuineReport")}
                                                </span>

                                            ) : report.aiAnalysis.fakeReportProbability === "Medium" ? (

                                                <span className="
                                                    bg-yellow-100
                                                    text-yellow-700
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    font-semibold
                                                ">
                                                    🟡 {t("needsVerification")}
                                                </span>

                                            ) : (

                                                <span className="
                                                    bg-red-100
                                                    text-red-700
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    font-semibold
                                                ">
                                                    🔴 {t("possibleFakeReport")}
                                                </span>

                                            )
                                        }

                                    </div>


                                    {/* Summary */}

                                    <div className="mt-5">

                                        <p className="font-semibold">
                                            {t("aiSummary")}
                                        </p>

                                        <p className="text-gray-700 mt-1">
                                            {report.aiAnalysis.summary ||
                                                t("notAvailable")}
                                        </p>

                                    </div>


                                    {/* Reason */}

                                    <div className="mt-4">

                                        <p className="font-semibold">
                                            {t("aiReason")}
                                        </p>

                                        <p className="text-gray-700 mt-1">
                                            {report.aiAnalysis.reason ||
                                                t("notAvailable")}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        )
                    }


                    {/* Images */}

                    {
                        report.images?.length > 0 && (

                            <div>

                                <h3 className="
                                    text-xl
                                    font-semibold
                                    mb-4
                                ">
                                    📷 {t("uploadedImages")}
                                </h3>


                                <div className="
                                    grid
                                    grid-cols-2
                                    md:grid-cols-4
                                    gap-4
                                ">

                                    {
                                        report.images.map(
                                            (image, index) => (

                                                <img
                                                    key={index}
                                                    src={image}
                                                    alt={`${t("reportDetails")} ${index + 1}`}
                                                    className="
                                                        w-full
                                                        h-40
                                                        object-cover
                                                        rounded-lg
                                                        border
                                                        shadow
                                                    "
                                                />

                                            )
                                        )
                                    }

                                </div>

                            </div>

                        )
                    }


                    {/* Location */}

                    {
                        report.location && (

                            <div>

                                <h3 className="
                                    text-xl
                                    font-semibold
                                    mb-4
                                ">
                                    📍 {t("incidentLocation")}
                                </h3>


                                <div className="
                                    bg-gray-50
                                    rounded-xl
                                    border
                                    p-4
                                    overflow-hidden
                                ">

                                    <div className="
                                        rounded-xl
                                        overflow-hidden
                                    ">

                                        <ReportLocationMap
                                            report={report}
                                        />

                                    </div>


                                    <div className="
                                        mt-4
                                        space-y-2
                                    ">

                                        <p>
                                            <strong>
                                                {t("latitude")}:
                                            </strong>{" "}
                                            {report.location.latitude}
                                        </p>


                                        <p>
                                            <strong>
                                                {t("longitude")}:
                                            </strong>{" "}
                                            {report.location.longitude}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        )
                    }


                    {/* Footer */}

                    <div className="
                        flex
                        justify-end
                        border-t
                        pt-6
                    ">

                        <button
                            onClick={closeModal}
                            className="
                                px-6
                                py-2
                                rounded-lg
                                bg-gray-700
                                text-white
                                hover:bg-gray-800
                            "
                        >
                            {t("close")}
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default UserReportDetailsModal;