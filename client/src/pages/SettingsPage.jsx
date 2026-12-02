import { useEffect, useState } from "react";
import { getSettings, saveSettings } from "../services/settingsService";
import { useTheme } from "../context/ThemeContext";
import ChangePasswordModal from "../components/profile/ChangePasswordModal";

function SettingsPage() {
    const { darkMode, changeDarkMode } = useTheme();

    const [settings, setSettings] = useState({
        nearbyAlerts: true,
        statusUpdates: true,
        emailNotifications: false,
        locationAccess: true,
        verifiedOnly: false,
        mapView: "Nearby Incidents"
    });

    const [saved, setSaved] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

    useEffect(() => {
        const savedSettings = getSettings();
        setSettings(savedSettings);
    }, []);

    // Instant auto-save toggle handler
    const handleToggle = (name) => {
        setSettings((previous) => {
            const updated = {
                ...previous,
                [name]: !previous[name]
            };
            saveSettings({
                ...updated,
                darkMode
            });
            return updated;
        });
        setSaved(true);
        setTimeout(() => {
            setSaved(false);
        }, 2500);
    };

    // Instant auto-save map view selector handler
    const handleMapViewChange = (event) => {
        const value = event.target.value;
        setSettings((previous) => {
            const updated = {
                ...previous,
                mapView: value
            };
            saveSettings({
                ...updated,
                darkMode
            });
            return updated;
        });
        setSaved(true);
        setTimeout(() => {
            setSaved(false);
        }, 2500);
    };

    const handleSave = () => {
        saveSettings({
            ...settings,
            darkMode
        });
        setSaved(true);
        setTimeout(() => {
            setSaved(false);
        }, 2500);
    };

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-950 py-8 px-4 sm:px-6 transition-colors">
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Page Header */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                            ⚙️ Settings & Preferences
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-1 text-sm font-medium">
                            Manage your CrowdSafe notification alerts, privacy preferences, and security.
                        </p>
                    </div>

                    {saved && (
                        <span className="px-3.5 py-1.5 bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs font-extrabold flex items-center gap-1.5 animate-fade-in">
                            ✓ Saved instantly!
                        </span>
                    )}
                </div>

                {/* Notifications & Alerts */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
                        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            🔔 Notifications & Alerts
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Choose which real-time alerts you want to receive.
                        </p>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        <SettingToggle
                            title="Nearby Incident Alerts"
                            description="Receive real-time alerts about high-risk incidents near your location."
                            enabled={settings.nearbyAlerts}
                            onChange={() => handleToggle("nearbyAlerts")}
                        />
                        <SettingToggle
                            title="Report Status Updates"
                            description="Get notified immediately when the status of your report changes."
                            enabled={settings.statusUpdates}
                            onChange={() => handleToggle("statusUpdates")}
                        />
                        <SettingToggle
                            title="Email Notifications"
                            description="Receive important updates and password resets by email."
                            enabled={settings.emailNotifications}
                            onChange={() => handleToggle("emailNotifications")}
                        />
                    </div>
                </div>

                {/* Location & Privacy */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
                        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            📍 Location & Privacy
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Control how CrowdSafe uses your device location.
                        </p>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        <SettingToggle
                            title="Location Access"
                            description="Allow CrowdSafe to use your live location for safe navigation and nearby map markers."
                            enabled={settings.locationAccess}
                            onChange={() => handleToggle("locationAccess")}
                        />
                        <SettingToggle
                            title="Verified Incidents Only"
                            description="Show only admin-verified incidents on the live map."
                            enabled={settings.verifiedOnly}
                            onChange={() => handleToggle("verifiedOnly")}
                        />
                    </div>
                </div>

                {/* Map Preferences */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
                        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            🗺️ Map Preferences
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Manage default incident filtering on the live map.
                        </p>
                    </div>

                    <div className="p-6">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                            Default Map View
                        </label>
                        <select
                            value={settings.mapView}
                            onChange={handleMapViewChange}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-900 dark:text-white"
                        >
                            <option value="Nearby Incidents">Nearby Incidents</option>
                            <option value="All Incidents">All Incidents</option>
                            <option value="Verified Incidents">Verified Incidents</option>
                        </select>
                    </div>
                </div>

                {/* Appearance & Dark Mode */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
                        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            🎨 Appearance
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Customize application light & dark theme.</p>
                    </div>

                    <SettingToggle
                        title="Dark Mode"
                        description="Toggle between Light mode and Dark mode."
                        enabled={darkMode}
                        onChange={() => changeDarkMode(!darkMode)}
                    />
                </div>

                {/* Account Security */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
                        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            🔐 Account Security
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Update your account password and security credentials.
                        </p>
                    </div>

                    <div className="p-6 flex items-center justify-between">
                        <div>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Account Password</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                Ensure your account is protected with a strong, unique password.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsPasswordModalOpen(true)}
                            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs transition shadow-md shadow-blue-500/20"
                        >
                            🔑 Change Password
                        </button>
                    </div>
                </div>

                {/* Save Changes Bar */}
                <div className="flex items-center justify-between pt-4 pb-12">
                    {saved ? (
                        <span className="text-emerald-600 dark:text-emerald-400 text-sm font-bold flex items-center gap-1">
                            ✓ Settings saved instantly!
                        </span>
                    ) : (
                        <span className="text-xs text-slate-500">Settings save automatically when toggled.</span>
                    )}

                    <button
                        type="button"
                        onClick={handleSave}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-500/30 transition"
                    >
                        Save Changes
                    </button>
                </div>
            </div>

            {/* Change Password Modal */}
            <ChangePasswordModal
                isOpen={isPasswordModalOpen}
                onClose={() => setIsPasswordModalOpen(false)}
            />
        </div>
    );
}

function SettingToggle({ title, description, enabled, onChange }) {
    return (
        <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
            <div className="pr-6">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{description}</p>
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={enabled}
                onClick={onChange}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    enabled ? "bg-blue-600" : "bg-slate-300 dark:bg-slate-700"
                }`}
            >
                <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 mt-0.5 ${
                        enabled ? "translate-x-5" : "translate-x-0.5"
                    }`}
                />
            </button>
        </div>
    );
}

export default SettingsPage;