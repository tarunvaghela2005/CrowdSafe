import IncidentMap from "../map/IncidentMap";
import { useTranslation } from "react-i18next";

function IncidentMapSection() {

    const { t } = useTranslation();

    return (
        <section className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">

            {/* Header */}
            <div className="flex items-center justify-between mb-5">

                <h2 className="text-2xl font-bold text-gray-800">
                    🗺 {t("incidentMap.title")}
                </h2>

                <span className="text-sm text-gray-500">
                    {t("incidentMap.subtitle")}
                </span>

            </div>

            {/* Map Container */}
            <div className="rounded-xl overflow-hidden border border-gray-200">

                <div className="h-[500px] w-full">
                    <IncidentMap />
                </div>

            </div>

        </section>
    );
}

export default IncidentMapSection;