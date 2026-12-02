import { useTranslation } from "react-i18next";

function LanguageSwitcher({ fullWidth = false }) {
    const { i18n } = useTranslation();

    const changeLanguage = (language) => {
        i18n.changeLanguage(language);
        localStorage.setItem("language", language);
    };

    return (
        <select
            value={i18n.language}
            onChange={(e) => changeLanguage(e.target.value)}
            className={`${
                fullWidth ? "w-full" : ""
            } px-3.5 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs font-extrabold shadow-sm outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer transition`}
            title="Select Application Language"
            aria-label="Language Selector"
        >
            <option value="en">🇺🇸 English</option>
            <option value="hi">🇮🇳 हिन्दी (Hindi)</option>
            <option value="gu">🇮🇳 ગુજરાતી (Gujarati)</option>
        </select>
    );
}

export default LanguageSwitcher;