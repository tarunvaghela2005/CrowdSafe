import { createContext, useContext, useEffect, useState } from "react";
import { getSettings, saveSettings } from "../services/settingsService";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [darkMode, setDarkMode] = useState(() => {
        try {
            const settings = getSettings();
            return settings.darkMode === true;
        } catch (e) {
            return false;
        }
    });

    // Synchronously apply theme class to HTML root element and body
    const applyTheme = (isDark) => {
        const root = document.documentElement;
        if (isDark) {
            root.classList.add("dark");
            document.body.classList.add("dark");
            document.body.style.backgroundColor = "#090d16";
            document.body.style.color = "#f8fafc";
        } else {
            root.classList.remove("dark");
            document.body.classList.remove("dark");
            document.body.style.backgroundColor = "#f8fafc";
            document.body.style.color = "#0f172a";
        }
    };

    useEffect(() => {
        applyTheme(darkMode);
    }, [darkMode]);

    useEffect(() => {
        const handleSettingsChange = () => {
            const settings = getSettings();
            const isDark = settings.darkMode === true;
            setDarkMode(isDark);
            applyTheme(isDark);
        };

        window.addEventListener("crowdSafeSettingsChanged", handleSettingsChange);
        return () => {
            window.removeEventListener("crowdSafeSettingsChanged", handleSettingsChange);
        };
    }, []);

    const toggleDarkMode = () => {
        const newValue = !darkMode;
        setDarkMode(newValue);
        applyTheme(newValue);

        const currentSettings = getSettings();
        saveSettings({
            ...currentSettings,
            darkMode: newValue
        });
    };

    const changeDarkMode = (value) => {
        setDarkMode(value);
        applyTheme(value);

        const currentSettings = getSettings();
        saveSettings({
            ...currentSettings,
            darkMode: value
        });
    };

    return (
        <ThemeContext.Provider
            value={{
                darkMode,
                toggleDarkMode,
                changeDarkMode
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }
    return context;
}