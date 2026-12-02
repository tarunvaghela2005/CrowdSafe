import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../common/LanguageSwitcher";
import ThemeToggle from "../common/ThemeToggle";

function AdminHeader({ user }) {
    const { t } = useTranslation();

    return (
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-400 text-white flex items-center justify-center text-2xl shadow-lg glow-blue">
                        🛡️
                    </div>
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                            {t("appName")} Admin Command Center
                        </h1>
                        <p className="text-blue-200 text-xs sm:text-sm font-medium mt-0.5">
                            {t("welcome")}, <span className="font-bold text-white">{user?.name || "Administrator"}</span>
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <LanguageSwitcher />
                    <span className="px-4 py-2 bg-blue-600/30 border border-blue-400/40 text-cyan-300 rounded-xl font-bold text-xs shadow-inner">
                        ⚡ Administrator Mode
                    </span>
                </div>
            </div>
        </div>
    );
}

export default AdminHeader;