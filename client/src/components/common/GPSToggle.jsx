import { useEffect, useState } from "react";
import { getSettings, saveSettings } from "../../services/settingsService";

/**
 * GPSToggle
 * A mobile-style ON/OFF button for Location Access.
 *
 * Props:
 *  - fullWidth  (bool) : expands to full width like sidebar buttons
 *  - showLabel  (bool) : show text label (default true)
 *  - size       (string): "sm" | "md" (default "md")
 */
function GPSToggle({ fullWidth = false, showLabel = true, size = "md" }) {
    const [gpsEnabled, setGpsEnabled] = useState(() => getSettings().locationAccess);

    // Sync with external settings changes (e.g. from SettingsPage)
    useEffect(() => {
        const sync = () => setGpsEnabled(getSettings().locationAccess);
        window.addEventListener("crowdSafeSettingsChanged", sync);
        return () => window.removeEventListener("crowdSafeSettingsChanged", sync);
    }, []);

    const handleToggle = () => {
        const currentSettings = getSettings();
        const updated = {
            ...currentSettings,
            locationAccess: !currentSettings.locationAccess
        };
        saveSettings(updated);
        setGpsEnabled(updated.locationAccess);
    };

    // Visual pill sizes
    const pillW = size === "sm" ? "w-8"  : "w-9";
    const pillH = size === "sm" ? "h-4"  : "h-5";
    const dotSz = size === "sm" ? "h-3 w-3" : "h-4 w-4";
    const dotOn = size === "sm" ? "translate-x-4" : "translate-x-4";

    return (
        <button
            type="button"
            onClick={handleToggle}
            title={gpsEnabled ? "GPS is ON — Click to turn OFF" : "GPS is OFF — Click to turn ON"}
            aria-label="Toggle GPS Location Access"
            aria-pressed={gpsEnabled}
            className={`${
                fullWidth ? "w-full justify-between" : ""
            } px-3.5 py-2.5 rounded-2xl border font-extrabold text-xs flex items-center gap-2 transition-all duration-300 shadow-sm cursor-pointer ${
                gpsEnabled
                    ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
                    : "bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
            }`}
        >
            {/* Icon + Label */}
            <div className="flex items-center gap-2">
                <span
                    className={`text-base transition-all duration-300 ${
                        gpsEnabled ? "animate-pulse" : "opacity-50"
                    }`}
                >
                    📡
                </span>
                {showLabel && (
                    <span className="text-xs font-extrabold">
                        GPS {gpsEnabled ? "ON" : "OFF"}
                    </span>
                )}
            </div>

            {/* Visual Toggle Pill (mobile-style) */}
            <span
                className={`relative inline-flex ${pillH} ${pillW} flex-shrink-0 cursor-pointer rounded-full transition-colors duration-300 ${
                    gpsEnabled ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600"
                }`}
            >
                <span
                    className={`inline-block ${dotSz} transform rounded-full shadow transition-all duration-300 mt-0.5 ${
                        gpsEnabled
                            ? `${dotOn} bg-white`
                            : "translate-x-0.5 bg-white"
                    }`}
                />
            </span>
        </button>
    );
}

export default GPSToggle;
