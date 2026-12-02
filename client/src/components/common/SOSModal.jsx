import { useEffect, useState } from "react";
import socket from "../../socket/socket";

function SOSModal({ isOpen, onClose }) {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [countdown, setCountdown] = useState(3);
    const [isTriggered, setIsTriggered] = useState(false);
    const [location, setLocation] = useState(null);
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [copiedHotline, setCopiedHotline] = useState("");

    useEffect(() => {
        if (!isOpen) {
            setCountdown(3);
            setIsTriggered(false);
            setCopiedHotline("");
            return;
        }

        if (navigator.geolocation) {
            setLoadingLocation(true);
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setLocation({
                        latitude: pos.coords.latitude,
                        longitude: pos.coords.longitude
                    });
                    setLoadingLocation(false);
                },
                () => {
                    setLoadingLocation(false);
                },
                { enableHighAccuracy: true }
            );
        }
    }, [isOpen]);

    useEffect(() => {
        let timer;
        if (isOpen && !isTriggered && countdown > 0) {
            timer = setInterval(() => {
                setCountdown((prev) => prev - 1);
            }, 1000);
        } else if (isOpen && countdown === 0 && !isTriggered) {
            triggerSOS();
        }
        return () => clearInterval(timer);
    }, [isOpen, countdown, isTriggered]);

    const triggerSOS = () => {
        setIsTriggered(true);
        const sosData = {
            user: {
                id: user._id,
                name: user.name || "Citizen User",
                email: user.email || "Unknown"
            },
            // Send real GPS coordinates only — never fake/hardcoded fallback
            location: location || null,
            locationAvailable: !!location,
            timestamp: new Date().toISOString(),
            message: location
                ? "🚨 EMERGENCY SOS PANIC SIGNAL TRIGGERED BY CITIZEN!"
                : "🚨 EMERGENCY SOS TRIGGERED — GPS LOCATION UNAVAILABLE (Browser denied or still loading)"
        };

        socket.emit("sos_alert", sosData);
    };

    const handleCancelSOS = () => {
        const cancelData = {
            user: {
                id: user._id,
                name: user.name || "Citizen User"
            },
            timestamp: new Date().toISOString(),
            message: "🟢 CITIZEN MARKED THEMSELVES SAFE / SOS CANCELLED."
        };

        socket.emit("cancel_sos_alert", cancelData);
        setIsTriggered(false);
        onClose();
    };

    const handleHotlineClick = (e, number, label) => {
        const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

        if (!isMobile) {
            e.preventDefault();
            navigator.clipboard.writeText(number);
            setCopiedHotline(`${label}: ${number}`);
            setTimeout(() => setCopiedHotline(""), 4000);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border-2 border-red-600 dark:border-red-500 p-6 space-y-6 text-center">
                {/* Header Badge */}
                <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/80 text-red-600 dark:text-red-400 flex items-center justify-center text-3xl mx-auto shadow-lg shadow-red-500/30 animate-pulse">
                    🚨
                </div>

                {!isTriggered ? (
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-2xl font-black text-red-600 dark:text-red-400 uppercase tracking-tight">
                                Emergency SOS Signal
                            </h2>
                            <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold mt-1">
                                Broadcasting live GPS location to admins and nearby emergency responders in:
                            </p>
                        </div>

                        {/* Visual Countdown Ring */}
                        <div className="w-24 h-24 rounded-full border-4 border-red-600 flex items-center justify-center text-4xl font-black text-red-600 dark:text-red-400 mx-auto shadow-inner bg-red-50 dark:bg-red-950/40 animate-pulse">
                            {countdown}s
                        </div>

                        <div className="p-3 bg-red-50 dark:bg-red-950/40 rounded-2xl border border-red-200 dark:border-red-800/80 text-xs font-semibold text-red-700 dark:text-red-300">
                            📍 GPS Location:{" "}
                            {loadingLocation
                                ? "Capturing..."
                                : location
                                ? `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`
                                : "⚠️ Location unavailable — please enable GPS"}
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full py-3.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-800 dark:text-white rounded-2xl font-extrabold text-sm transition shadow-md"
                        >
                            ✕ Cancel SOS Signal
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4 animate-fade-in">
                        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/60 rounded-2xl border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold leading-relaxed">
                            ✓ EMERGENCY SOS BROADCAST SENT!
                            <p className="text-[11px] font-normal opacity-90 mt-1">
                                Admins and nearby responders have been notified with your live GPS location coordinates.
                            </p>
                        </div>

                        {/* Copied Feedback Toast for Desktop */}
                        {copiedHotline && (
                            <div className="p-3 bg-blue-50 dark:bg-blue-950/80 border border-blue-300 dark:border-blue-800 text-blue-700 dark:text-blue-300 rounded-xl text-xs font-extrabold animate-bounce">
                                📋 Copied hotline number ({copiedHotline}) to clipboard! Dial directly on your mobile device.
                            </div>
                        )}

                        {/* Quick Direct Hotline Dial Buttons */}
                        <div className="space-y-2">
                            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                Direct Emergency Hotlines:
                            </h4>

                            <div className="grid grid-cols-2 gap-2.5 text-xs font-black">
                                <a
                                    href="tel:108"
                                    onClick={(e) => handleHotlineClick(e, "108", "Ambulance")}
                                    className="p-3 bg-red-600 text-white rounded-2xl flex items-center justify-center gap-2 hover:bg-red-700 transition shadow cursor-pointer"
                                >
                                    🚑 108 Ambulance
                                </a>
                                <a
                                    href="tel:100"
                                    onClick={(e) => handleHotlineClick(e, "100", "Police")}
                                    className="p-3 bg-blue-600 text-white rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-700 transition shadow cursor-pointer"
                                >
                                    🚓 100 Police
                                </a>
                                <a
                                    href="tel:101"
                                    onClick={(e) => handleHotlineClick(e, "101", "Fire")}
                                    className="p-3 bg-amber-600 text-white rounded-2xl flex items-center justify-center gap-2 hover:bg-amber-700 transition shadow cursor-pointer"
                                >
                                    🚒 101 Fire
                                </a>
                                <a
                                    href="tel:112"
                                    onClick={(e) => handleHotlineClick(e, "112", "National Hotline")}
                                    className="p-3 bg-purple-600 text-white rounded-2xl flex items-center justify-center gap-2 hover:bg-purple-700 transition shadow cursor-pointer"
                                >
                                    🛡️ 112 Hotline
                                </a>
                            </div>
                        </div>

                        {/* Cancel Active SOS Button */}
                        <button
                            type="button"
                            onClick={handleCancelSOS}
                            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-extrabold text-xs shadow-md transition"
                        >
                            🟢 I am Safe Now / Cancel Active SOS
                        </button>

                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full py-2.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-xs hover:bg-slate-300 transition"
                        >
                            Close Window
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default SOSModal;
