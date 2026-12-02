const SETTINGS_KEY = "crowdSafeSettings";

const defaultSettings = {
    nearbyAlerts: true,
    statusUpdates: true,
    emailNotifications: false,
    locationAccess: true,
    verifiedOnly: false,
    mapView: "Nearby Incidents",
    darkMode: false
};


// =====================================================
// Get Settings
// =====================================================

export const getSettings = () => {

    try {

        const savedSettings =
            localStorage.getItem(SETTINGS_KEY);

        if (!savedSettings) {

            return {
                ...defaultSettings
            };

        }

        return {
            ...defaultSettings,
            ...JSON.parse(savedSettings)
        };

    } catch (error) {

        console.error(
            "Get Settings Error:",
            error
        );

        return {
            ...defaultSettings
        };

    }

};


// =====================================================
// Save Settings
// =====================================================

export const saveSettings = (settings) => {

    try {

        localStorage.setItem(
            SETTINGS_KEY,
            JSON.stringify(settings)
        );

        // Notify other parts of the application
        window.dispatchEvent(
            new Event("crowdSafeSettingsChanged")
        );

        return settings;

    } catch (error) {

        console.error(
            "Save Settings Error:",
            error
        );

        return settings;

    }

};


// =====================================================
// Update One Setting
// =====================================================

export const updateSetting = (
    name,
    value
) => {

    const currentSettings =
        getSettings();

    const updatedSettings = {

        ...currentSettings,

        [name]: value

    };

    saveSettings(updatedSettings);

    return updatedSettings;

};


// =====================================================
// Reset Settings
// =====================================================

export const resetSettings = () => {

    const settings = {
        ...defaultSettings
    };

    saveSettings(settings);

    return settings;

};