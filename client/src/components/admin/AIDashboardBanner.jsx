import { useTranslation } from "react-i18next";

function AIDashboardBanner() {

    const { t } = useTranslation();

    return (

        <div className="mb-8 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-xl">

            <div className="p-8">

                <h1 className="text-3xl font-bold flex items-center gap-3">

                    🤖 {t("aiIncidentDashboard")}

                </h1>

                <p className="mt-3 text-blue-100 text-lg">

                    {t("aiDashboardDescription")}

                </p>

            </div>

        </div>

    );

}

export default AIDashboardBanner;