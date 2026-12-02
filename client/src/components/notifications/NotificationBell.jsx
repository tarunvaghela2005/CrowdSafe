import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import {
    getUnreadNotificationCount
} from "../../services/notificationService";

function NotificationBell({ onClick }) {

    const { t } = useTranslation();

    const [unreadCount, setUnreadCount] = useState(0);

    // =====================================
    // Fetch Unread Notification Count
    // =====================================

    const fetchUnreadCount = async () => {

        try {

            const response =
                await getUnreadNotificationCount();

            setUnreadCount(
                response.data.count || 0
            );

        } catch (error) {

            console.error(
                "Failed to fetch notification count:",
                error
            );

        }

    };


    // =====================================
    // Load Notification Count
    // =====================================

    useEffect(() => {

        fetchUnreadCount();

        // Refresh count periodically
        const interval = setInterval(() => {

            fetchUnreadCount();

        }, 30000);

        return () => clearInterval(interval);

    }, []);


    return (

        <button
            type="button"
            onClick={onClick}
            title={t("notifications")}
            className="
                relative
                p-2
                rounded-full
                hover:bg-gray-100
                transition
                focus:outline-none
            "
        >

            {/* Notification Bell */}

            <span className="text-2xl">
                🔔
            </span>


            {/* Unread Count */}

            {unreadCount > 0 && (

                <span
                    className="
                        absolute
                        -top-1
                        -right-1
                        min-w-[20px]
                        h-5
                        px-1
                        bg-red-600
                        text-white
                        text-xs
                        font-bold
                        rounded-full
                        flex
                        items-center
                        justify-center
                        border-2
                        border-white
                    "
                >

                    {unreadCount > 99
                        ? "99+"
                        : unreadCount}

                </span>

            )}

        </button>

    );

}

export default NotificationBell;