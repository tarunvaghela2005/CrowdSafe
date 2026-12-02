import API from "../api/axios";

const token = () =>
    localStorage.getItem("token");

// ==========================
// Get My Reports
// ==========================
export const getMyReports = () =>

    API.get(
        "/reports/my-reports",
        {
            headers: {
                Authorization: `Bearer ${token()}`
            }
        }
    );

// ==========================
// Get User Reports
// ==========================
export const getUserReports = () =>

    API.get(
        "/users/reports",
        {
            headers: {
                Authorization: `Bearer ${token()}`
            }
        }
    );

export const createReport = (formData) =>

    API.post(
        "/reports",
        formData,
        {
            headers: {
                Authorization: `Bearer ${token()}`,
                "Content-Type": "multipart/form-data"
            }
        }
    );