import API from "../api/axios";

// =====================================
// Get User Notifications
// =====================================

export const getMyNotifications = async () => {

    const token = localStorage.getItem("token");

    return API.get("/notifications/my", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

};


// =====================================
// Mark Notification as Read
// =====================================

export const markNotificationAsRead = async (id) => {

    const token = localStorage.getItem("token");

    return API.patch(
        `/notifications/${id}/read`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

};


// =====================================
// Delete Notification
// =====================================

export const deleteNotification = async (id) => {

    const token = localStorage.getItem("token");

    return API.delete(
        `/notifications/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

};


export const markAllNotificationsAsRead = async () => {

    const token = localStorage.getItem("token");

    return API.patch(
        "/notifications/read-all",
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

};