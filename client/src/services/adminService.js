import API from "../api/axios";


const authHeader = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
});


// Dashboard Statistics
export const getStatistics = () =>
    API.get(
        "/reports/statistics",
        authHeader()
    );


// Get Reports
export const getReports = () =>
    API.get(
        "/reports",
        authHeader()
    );


// Get Users
export const getUsers = () =>
    API.get(
        "/users",
        authHeader()
    );


// Change User Role
export const changeUserRole = (
    id,
    role
) =>
    API.patch(
        `/users/${id}/role`,
        {
            role
        },
        authHeader()
    );


// Delete User
export const removeUser = (id) =>
    API.delete(
        `/users/${id}`,
        authHeader()
    );


// Update Report Status
export const updateReport = (
    id,
    status,
    adminRemark
) =>
    API.patch(
        `/reports/${id}/status`,
        {
            status,
            adminRemark
        },
        authHeader()
    );


// Filter Reports By AI Risk
export const filterReportsByRisk = (risk) =>
    API.get(
        `/reports/filter/risk?risk=${risk}`,
        authHeader()
    );


// AI Analytics Dashboard
export const getAIAnalytics = () =>
    API.get(
        "/admin/analytics/ai",
        authHeader()
    );