import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import socket from "../../socket/socket";

import {
    getMyNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification
} from "../../services/notificationService";

function NotificationBell() {

    const { t } = useTranslation();

    const [notifications, setNotifications] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    // ==========================
    // Load Notifications
    // ==========================

    const loadNotifications = async () => {

        try {

            const response = await getMyNotifications();

            if (response.data.success) {

                setNotifications(
                    response.data.data || []
                );

            }

        } catch (error) {

            console.error(
                "Notification Load Error:",
                error
            );

        }

    };

    // ==========================
    // Socket + Initial Load
    // ==========================

    useEffect(() => {

        loadNotifications();

        const user = JSON.parse(
            localStorage.getItem("user") || "{}"
        );

        // Join user's private notification room

        if (user?.id) {

            socket.emit(
                "joinRoom",
                user.id
            );

        }

        // Listen for realtime notifications

        const handleNotification = (data) => {

            console.log(
                "New Notification:",
                data
            );

            const newNotification = {

                _id:
                    data._id ||
                    Date.now().toString(),

                title:
                    data.title ||
                    t("notification"),
                message:
                    data.message ||
                    "",

                type:
                    data.type ||
                    "System",

                isRead: false,

                createdAt:
                    data.createdAt ||
                    new Date().toISOString()

            };

            setNotifications(
                (prev) => [
                    newNotification,
                    ...prev
                ]
            );

        };

        socket.on(
            "notification",
            handleNotification
        );

        return () => {

            socket.off(
                "notification",
                handleNotification
            );

        };

    }, []);

    // ==========================
    // Unread Count
    // ==========================

    const unreadCount =
        notifications.filter(
            (notification) =>
                !notification.isRead
        ).length;

    // ==========================
    // Mark As Read
    // ==========================

    const handleMarkAsRead = async (
        notification
    ) => {

        if (notification.isRead) {
            return;
        }

        try {

            await markNotificationAsRead(
                notification._id
            );

            setNotifications(
                (prev) =>
                    prev.map((item) =>
                        item._id ===
                            notification._id
                            ? {
                                ...item,
                                isRead: true
                            }
                            : item
                    )
            );

        } catch (error) {

            console.error(
                "Mark Notification Error:",
                error
            );

        }

    };

    // ==========================
    // Mark All As Read
    // ==========================

    const handleMarkAllAsRead = async () => {

        if (unreadCount === 0) {
            return;
        }

        try {

            await markAllNotificationsAsRead();

            setNotifications(
                (prev) =>
                    prev.map(
                        (notification) => ({
                            ...notification,
                            isRead: true
                        })
                    )
            );

        } catch (error) {

            console.error(
                "Mark All Notifications Error:",
                error
            );

        }

    };

    // ==========================
    // Delete Notification
    // ==========================

    const handleDelete = async (
        notificationId
    ) => {

        try {

            await deleteNotification(
                notificationId
            );

            setNotifications(
                (prev) =>
                    prev.filter(
                        (item) =>
                            item._id !==
                            notificationId
                    )
            );

        } catch (error) {

            console.error(
                "Delete Notification Error:",
                error
            );

        }

    };

    // ==========================
    // Format Date
    // ==========================

    const formatDate = (date) => {

        if (!date) {
            return "";
        }

        return new Date(date).toLocaleString();

    };

    // ==========================
    // Notification Type Icon
    // ==========================

    const getNotificationIcon = (
        type
    ) => {

        switch (type) {

            case "Success":
                return "✅";

            case "Warning":
                return "⚠️";

            case "Report":
                return "📄";

            default:
                return "ℹ️";

        }

    };

    return (

        <div className="relative">

            {/* ==========================
                Notification Bell
            ========================== */}

            <button
                type="button"
                onClick={() =>
                    setIsOpen(
                        (prev) => !prev
                    )
                }
                className="
                    relative
                    bg-white
                    border
                    border-gray-300
                    rounded-full
                    w-11
                    h-11
                    flex
                    items-center
                    justify-center
                    text-xl
                    hover:bg-gray-100
                    transition
                "
                title={t("notifications")}
            >

                🔔

                {/* Unread Count */}

                {unreadCount > 0 && (

                    <span className="
                        absolute
                        -top-1
                        -right-1
                        bg-red-600
                        text-white
                        text-xs
                        font-bold
                        rounded-full
                        min-w-[20px]
                        h-5
                        px-1
                        flex
                        items-center
                        justify-center
                        border-2
                        border-white
                    ">

                        {unreadCount > 99
                            ? "99+"
                            : unreadCount}

                    </span>

                )}

            </button>


            {/* ==========================
                Notification Panel
            ========================== */}

            {isOpen && (

                <div className="
                    absolute
                    right-0
                    mt-3
                    w-96
                    max-w-[90vw]
                    bg-white
                    rounded-xl
                    shadow-2xl
                    border
                    border-gray-200
                    z-[9999]
                    overflow-hidden
                ">

                    {/* Header */}

                    <div className="
    px-4
    py-3
    border-b
    bg-gray-50
    flex
    justify-between
    items-center
">

                        {/* Notification Title */}

                        <div>

                            <h3 className="
            font-bold
            text-gray-800
        ">
                                🔔 {t("notifications")}
                            </h3>

                            <p className="
            text-xs
            text-gray-500
        ">
                                {unreadCount}{" "}
                                {t("unreadNotifications")}
                            </p>

                        </div>


                        {/* Header Actions */}

                        <div className="
        flex
        items-center
        gap-3
    ">

                            {/* Mark All As Read */}

                            {unreadCount > 0 && (

                                <button
                                    type="button"
                                    onClick={handleMarkAllAsRead}
                                    className="
                    text-xs
                    text-blue-600
                    hover:text-blue-800
                    font-medium
                    transition
                "
                                >
                                    Mark All as Read
                                </button>

                            )}


                            {/* Close */}

                            <button
                                type="button"
                                onClick={() =>
                                    setIsOpen(false)
                                }
                                className="
                text-gray-500
                hover:text-gray-800
                text-lg
            "
                            >
                                ✕
                            </button>

                        </div>

                    </div>

                    {/* Notification List */}

                    <div className="
                        max-h-[450px]
                        overflow-y-auto
                    ">

                        {notifications.length === 0 ? (

                            <div className="
                                p-8
                                text-center
                                text-gray-500
                            ">

                                <div className="
                                    text-4xl
                                    mb-3
                                ">
                                    🔕
                                </div>

                                <p>
                                    {t(
                                        "noNotifications"
                                    )}
                                </p>

                            </div>

                        ) : (

                            notifications.map(
                                (notification) => (

                                    <div
                                        key={
                                            notification._id
                                        }
                                        onClick={() =>
                                            handleMarkAsRead(
                                                notification
                                            )
                                        }
                                        className={`
                                            p-4
                                            border-b
                                            cursor-pointer
                                            transition
                                            ${notification.isRead
                                                ? "bg-white"
                                                : "bg-blue-50"
                                            }
                                            hover:bg-gray-100
                                        `}
                                    >

                                        <div className="
                                            flex
                                            gap-3
                                            items-start
                                        ">

                                            {/* Icon */}

                                            <div className="
                                                text-xl
                                                mt-1
                                            ">

                                                {
                                                    getNotificationIcon(
                                                        notification.type
                                                    )
                                                }

                                            </div>


                                            {/* Content */}

                                            <div className="
                                                flex-1
                                                min-w-0
                                            ">

                                                <div className="
                                                    flex
                                                    justify-between
                                                    gap-2
                                                ">

                                                    <h4 className="
                                                        font-semibold
                                                        text-gray-800
                                                    ">

                                                        {
                                                            notification.title
                                                        }

                                                    </h4>

                                                    {!notification.isRead && (

                                                        <span className="
                                                            w-2
                                                            h-2
                                                            rounded-full
                                                            bg-blue-600
                                                            mt-2
                                                            flex-shrink-0
                                                        " />

                                                    )}

                                                </div>

                                                <p className="
                                                    text-sm
                                                    text-gray-600
                                                    mt-1
                                                ">

                                                    {
                                                        notification.message
                                                    }

                                                </p>

                                                <p className="
                                                    text-xs
                                                    text-gray-400
                                                    mt-2
                                                ">

                                                    {
                                                        formatDate(
                                                            notification.createdAt
                                                        )
                                                    }

                                                </p>

                                            </div>


                                            {/* Delete */}

                                            <button
                                                type="button"
                                                onClick={(e) => {

                                                    e.stopPropagation();

                                                    handleDelete(
                                                        notification._id
                                                    );

                                                }}
                                                className="
                                                    text-gray-400
                                                    hover:text-red-600
                                                    transition
                                                "
                                                title={t(
                                                    "delete"
                                                )}
                                            >
                                                🗑
                                            </button>

                                        </div>

                                    </div>

                                )
                            )

                        )}

                    </div>

                </div>

            )}

        </div>

    );

}

export default NotificationBell;