import { useTranslation } from "react-i18next";

function AISmartFilter({

    searchTerm,
    setSearchTerm,

    categoryFilter,
    setCategoryFilter,

    priorityFilter,
    setPriorityFilter,

    riskFilter,
    setRiskFilter,

    verificationFilter,
    setVerificationFilter,

    statusFilter,
    setStatusFilter,

    sortBy,
    setSortBy,

    clearFilters

}) {

    const { t } = useTranslation();

    return (

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">

            <h2 className="text-xl font-bold mb-5">
                🤖 {t("aiSmartFilterTitle")}
            </h2>


            <div className="grid md:grid-cols-7 gap-4">

                <input
                    type="text"
                    placeholder={t("searchReports")}
                    className="border rounded-lg p-2"
                    value={searchTerm}
                    onChange={(e) =>
                        setSearchTerm(e.target.value)
                    }
                />


                <select
                    className="border rounded-lg p-2"
                    value={categoryFilter}
                    onChange={(e) =>
                        setCategoryFilter(e.target.value)
                    }
                >
                    <option>{t("all")}</option>
                    <option>{t("crime")}</option>
                    <option>{t("naturalDisaster")}</option>
                    <option>{t("roadAccident")}</option>
                    <option>{t("medicalEmergency")}</option>
                    <option>{t("fireEmergency")}</option>
                </select>


                <select
                    className="border rounded-lg p-2"
                    value={priorityFilter}
                    onChange={(e) =>
                        setPriorityFilter(e.target.value)
                    }
                >
                    <option>{t("all")}</option>
                    <option>{t("critical")}</option>
                    <option>{t("high")}</option>
                    <option>{t("medium")}</option>
                    <option>{t("low")}</option>
                </select>


                <select
                    className="border rounded-lg p-2"
                    value={riskFilter}
                    onChange={(e) =>
                        setRiskFilter(e.target.value)
                    }
                >
                    <option>{t("all")}</option>
                    <option>{t("high")}</option>
                    <option>{t("medium")}</option>
                    <option>{t("low")}</option>
                </select>


                <select
                    className="border rounded-lg p-2"
                    value={verificationFilter}
                    onChange={(e) =>
                        setVerificationFilter(e.target.value)
                    }
                >
                    <option>{t("all")}</option>
                    <option>{t("genuine")}</option>
                    <option>{t("suspicious")}</option>
                </select>


                <select
                    className="border rounded-lg p-2"
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }
                >
                    <option>{t("all")}</option>
                    <option>{t("pending")}</option>
                    <option>{t("verified")}</option>
                    <option>{t("rejected")}</option>
                    <option>{t("resolved")}</option>
                </select>


                <select
                    className="border rounded-lg p-2"
                    value={sortBy}
                    onChange={(e) =>
                        setSortBy(e.target.value)
                    }
                >
                    <option value="Latest">
                        {t("latest")}
                    </option>

                    <option value="Oldest">
                        {t("oldest")}
                    </option>

                    <option value="Highest Risk">
                        {t("highestRisk")}
                    </option>

                    <option value="Lowest Risk">
                        {t("lowestRisk")}
                    </option>

                    <option value="AI Confidence">
                        {t("aiConfidence")}
                    </option>

                    <option value="AI Priority">
                        {t("aiPriority")}
                    </option>

                </select>

            </div>


            <button
                onClick={clearFilters}
                className="mt-5 px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
                {t("clearFilters")}
            </button>

        </div>

    );

}

export default AISmartFilter;