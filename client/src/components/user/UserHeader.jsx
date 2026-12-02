import { useTranslation } from "react-i18next";

function UserHeader() {
    const { t } = useTranslation();
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    const userName = storedUser.name || "Citizen";

    return (
        <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 text-white flex items-center justify-center text-2xl shadow-lg glow-blue">
                🛡️
            </div>
            <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    Welcome back, <span className="text-blue-600 dark:text-blue-400">{userName}</span>! 👋
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium mt-0.5">
                    Real-Time Safety Incident Reporting & Safe Navigation Platform
                </p>
            </div>
        </div>
    );
}

export default UserHeader;