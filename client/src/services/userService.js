import API from "../api/axios";

const token = () =>
    localStorage.getItem("token");

// ==========================
// Get Profile
// ==========================
export const getProfile = () =>

    API.get(
        "/users/profile",
        {
            headers: {
                Authorization: `Bearer ${token()}`
            }
        }
    );

// ==========================
// Update Profile
// ==========================
export const updateProfile = (userData) =>

    API.put(
        "/users/profile",
        userData,
        {
            headers: {
                Authorization: `Bearer ${token()}`
            }
        }
    );

// ==========================
// Get My Reports
// ==========================
export const getMyReports = () =>

    API.get(
        "/users/reports",
        {
            headers: {
                Authorization: `Bearer ${token()}`
            }
        }
    );

// ==========================
// Change Password
// ==========================
export const changePassword = (passwordData) =>

    API.post(
        "/users/change-password",
        passwordData,
        {
            headers: {
                Authorization: `Bearer ${token()}`
            }
        }
    );