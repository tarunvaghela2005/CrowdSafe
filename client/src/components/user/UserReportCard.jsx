import { useState } from "react";
import { useTranslation } from "react-i18next";
import UserReportDetailsModal from "./UserReportDetailsModal";

function UserReportCard({ report }) {

    const { t } = useTranslation();

    const [showDetails, setShowDetails] = useState(false);

    return (

        <>

            <div className="
                bg-gray-50
                border
                border-gray-200
                rounded-xl
                shadow-md
                p-5
                hover:shadow-xl
                transition
            ">

                <h3 className="
                    text-xl
                    font-bold
                    text-blue-700
                    mb-3
                ">
                    {report.title}
                </h3>


                <p className="mb-2">

                    <span className="font-semibold">
                        {t("category")}:
                    </span>{" "}

                    {report.category?.name ||
                        t("notAvailable")}

                </p>


                <p className="mb-2">

                    <span className="font-semibold">
                        {t("status")}:
                    </span>{" "}

                    <span
                        className={`
                            px-2
                            py-1
                            rounded
                            text-white
                            text-sm

                            ${report.status === "Pending"
                                ? "bg-yellow-500"
                                : report.status === "Verified"
                                    ? "bg-green-600"
                                    : report.status === "Rejected"
                                        ? "bg-red-600"
                                        : "bg-blue-600"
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


                <p className="mb-2">

                    <span className="font-semibold">
                        {t("priority")}:
                    </span>{" "}

                    {report.priority ||
                        t("normal")}

                </p>


                <p className="mb-2">

                    <span className="font-semibold">
                        {t("description")}:
                    </span>{" "}

                    {report.description}

                </p>


                <p className="mb-2">

                    <span className="font-semibold">
                        {t("reportedBy")}:
                    </span>{" "}

                    {report.reportedBy?.name ||
                        t("unknown")}

                </p>


                <p className="mb-2">

                    <span className="font-semibold">
                        {t("email")}:
                    </span>{" "}

                    {report.reportedBy?.email ||
                        t("notAvailable")}

                </p>


                <p className="
                    text-sm
                    text-gray-500
                    mt-4
                ">
                    {new Date(
                        report.createdAt
                    ).toLocaleString()}
                </p>


                {/* View Button */}

                <button
                    onClick={() => setShowDetails(true)}
                    className="
                        mt-5
                        w-full
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        py-2
                        rounded-lg
                        font-semibold
                        transition
                    "
                >
                    👁 {t("viewDetails")}
                </button>

            </div>


            {/* Details Modal */}

            {
                showDetails && (

                    <UserReportDetailsModal
                        report={report}
                        closeModal={() =>
                            setShowDetails(false)
                        }
                    />

                )
            }

        </>

    );

}

export default UserReportCard;