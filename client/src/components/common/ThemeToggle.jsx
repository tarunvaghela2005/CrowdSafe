import { useTheme } from "../../context/ThemeContext";

function ThemeToggle({ fullWidth = false }) {
    const { darkMode, toggleDarkMode } = useTheme();

    return (
        <button
            type="button"
            onClick={toggleDarkMode}
            title={darkMode ? "Currently in Dark Mode (Click for Light Mode)" : "Currently in Light Mode (Click for Dark Mode)"}
            aria-label="Toggle Light / Dark Theme"
            className={`${
                fullWidth ? "w-full justify-between" : ""
            } px-3.5 py-2.5 rounded-2xl border font-extrabold text-xs flex items-center gap-2 transition-all duration-300 shadow-sm cursor-pointer ${
                darkMode
                    ? "bg-slate-800 text-amber-300 border-slate-700 hover:bg-slate-700"
                    : "bg-white text-slate-800 border-slate-300 hover:bg-slate-50"
            }`}
        >
            <div className="flex items-center gap-2">
                <span className="text-base">{darkMode ? "🌙" : "☀️"}</span>
                <span className="text-xs font-extrabold">
                    {darkMode ? "Dark Mode" : "Light Mode"}
                </span>
            </div>

            {/* Visual Toggle Switch Pill */}
            <span
                className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 ${
                    darkMode ? "bg-amber-400" : "bg-slate-300"
                }`}
            >
                <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition duration-200 mt-0.5 ${
                        darkMode ? "translate-x-4" : "translate-x-0.5"
                    }`}
                />
            </span>
        </button>
    );
}

export default ThemeToggle;
