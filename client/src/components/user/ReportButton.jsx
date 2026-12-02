import { useTranslation } from "react-i18next";

function ReportButton() {

    const { t } = useTranslation();

    return (

        <button
            onClick={() => window.location.href = "/report"}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition mb-8"
        >
            {t("reportNewIncident")}
        </button>

    );

}

export default ReportButton;