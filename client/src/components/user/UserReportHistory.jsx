import { useTranslation } from "react-i18next";
import UserReportCard from "./UserReportCard";

function UserReportHistory({ reports }) {

    const { t } = useTranslation();

    return (

        <div className="bg-white rounded-xl shadow-lg p-6">

            <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                {t("myReportHistory")}
            </h2>

            {
                reports.length === 0 ? (

                    <p className="text-gray-500">
                        {t("noReportsFound")}
                    </p>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {
                            reports.map(report => (

                                <UserReportCard
                                    key={report._id}
                                    report={report}
                                />

                            ))
                        }

                    </div>

                )
            }

        </div>

    );

}

export default UserReportHistory;