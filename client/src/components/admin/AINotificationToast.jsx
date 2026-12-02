import { useEffect, useState } from "react";
import socket from "../../socket/socket";

function AINotificationToast() {
    const [notification, setNotification] = useState(null);
    const [sosAlert, setSosAlert] = useState(null);
    const [cancelMessage, setCancelMessage] = useState(null);

    useEffect(() => {
        const handleAiNotification = (data) => {
            setNotification(data);
            setTimeout(() => {
                setNotification(null);
            }, 5000);
        };

        const handleSosAlert = (data) => {
            console.log("🚨 REALTIME SOS ALERT RECEIVED:", data);
            setSosAlert(data);
            setCancelMessage(null);
            setTimeout(() => {
                setSosAlert(null);
            }, 15000);
        };

        const handleCancelSosAlert = (data) => {
            console.log("🟢 REALTIME SOS CANCELLED RECEIVED:", data);
            setSosAlert(null);
            setCancelMessage(data);
            setTimeout(() => {
                setCancelMessage(null);
            }, 6000);
        };

        socket.on("aiNotification", handleAiNotification);
        socket.on("sos_alert", handleSosAlert);
        socket.on("cancel_sos_alert", handleCancelSosAlert);

        return () => {
            socket.off("aiNotification", handleAiNotification);
            socket.off("sos_alert", handleSosAlert);
            socket.off("cancel_sos_alert", handleCancelSosAlert);
        };
    }, []);

    return (
        <>
            {/* Realtime SOS Cancel Toast Banner */}
            {cancelMessage && (
                <div className="fixed top-5 right-5 z-[99999] bg-emerald-600 text-white shadow-2xl rounded-2xl p-5 w-96 border-2 border-emerald-400 animate-fade-in">
                    <div className="flex items-center justify-between">
                        <h2 className="font-black text-lg flex items-center gap-2">
                            🟢 CITIZEN MARKED SAFE
                        </h2>
                        <button
                            onClick={() => setCancelMessage(null)}
                            className="text-white font-bold text-xs bg-emerald-700 hover:bg-emerald-800 px-2 py-1 rounded-lg"
                        >
                            ✕ Dismiss
                        </button>
                    </div>
                    <p className="mt-2 text-xs font-bold">
                        User {cancelMessage.user?.name || "Citizen"} has marked themselves safe. Emergency SOS cleared.
                    </p>
                </div>
            )}

            {/* Realtime SOS Alert Toast Banner */}
            {sosAlert && (
                <div className="fixed top-5 right-5 z-[99999] bg-red-600 text-white shadow-2xl rounded-2xl p-5 w-96 border-2 border-red-400 animate-bounce">
                    <div className="flex items-center justify-between">
                        <h2 className="font-black text-lg flex items-center gap-2">
                            🚨 EMERGENCY SOS ALERT
                        </h2>
                        <button
                            onClick={() => setSosAlert(null)}
                            className="text-white font-bold text-xs bg-red-700 hover:bg-red-800 px-2 py-1 rounded-lg"
                        >
                            ✕ Dismiss
                        </button>
                    </div>

                    <p className="mt-2 text-sm font-extrabold">
                        From: {sosAlert.user?.name || "Citizen User"} ({sosAlert.user?.email || "User"})
                    </p>

                    <p className="text-xs mt-1 bg-red-700/80 p-2 rounded-xl font-semibold">
                        📍 GPS Location: Lat {sosAlert.location?.latitude?.toFixed(4)}, Lon {sosAlert.location?.longitude?.toFixed(4)}
                    </p>

                    <div className="mt-3 flex items-center justify-between text-xs font-bold">
                        <span className="opacity-90">{sosAlert.message}</span>
                        <a
                            href={`https://www.google.com/maps?q=${sosAlert.location?.latitude},${sosAlert.location?.longitude}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1 bg-white text-red-700 rounded-lg shadow font-extrabold hover:bg-red-50 transition shrink-0"
                        >
                            🗺️ Map Pin
                        </a>
                    </div>
                </div>
            )}

            {/* AI Notification Toast */}
            {notification && (
                <div
                    className={`fixed top-5 right-5 z-[99998] text-white shadow-xl rounded-xl p-5 w-96 ${
                        notification.type === "HIGH_RISK"
                            ? "bg-red-600"
                            : notification.type === "DUPLICATE"
                            ? "bg-yellow-500"
                            : "bg-pink-600"
                    }`}
                >
                    <h2 className="font-bold text-lg">
                        {notification.type === "HIGH_RISK" ? "🚨" : notification.type === "DUPLICATE" ? "⚠️" : "🚫"} AI Alert
                    </h2>
                    <p className="mt-2 font-semibold">{notification.title}</p>
                    <p className="text-sm">{notification.message}</p>
                </div>
            )}
        </>
    );
}

export default AINotificationToast;