import { useState, useRef, useEffect } from "react";

function CameraCaptureModal({ isOpen, onClose, onCapture }) {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [capturedImage, setCapturedImage] = useState(null);
    const [cameraError, setCameraError] = useState("");

    const startCamera = async () => {
        setCameraError("");
        setCapturedImage(null);
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
                audio: false
            });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            console.error("Camera Access Error:", err);
            setCameraError("Unable to access device camera. Please check camera permissions.");
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach((track) => track.stop());
            setStream(null);
        }
    };

    useEffect(() => {
        if (isOpen) {
            startCamera();
        } else {
            stopCamera();
        }
        return () => {
            stopCamera();
        };
    }, [isOpen]);

    const handleTakeSnap = () => {
        if (!videoRef.current || !canvasRef.current) return;
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 480;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
        setCapturedImage(dataUrl);
        stopCamera();
    };

    const handleRetake = () => {
        startCamera();
    };

    const handleConfirm = () => {
        if (!capturedImage) return;

        // Convert DataURL to File object
        fetch(capturedImage)
            .then((res) => res.blob())
            .then((blob) => {
                const file = new File([blob], `captured_incident_${Date.now()}.jpg`, {
                    type: "image/jpeg"
                });
                onCapture(file, capturedImage);
                onClose();
            })
            .catch((err) => {
                console.error("Blob conversion error:", err);
            });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
                {/* Modal Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                        📷 Snap Incident Photo
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xl font-bold p-1"
                    >
                        ✕
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 text-center">
                    {cameraError ? (
                        <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-200 mb-4">
                            ⚠️ {cameraError}
                        </div>
                    ) : null}

                    <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden flex items-center justify-center border border-slate-300 dark:border-slate-700 shadow-inner">
                        {capturedImage ? (
                            <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
                        ) : (
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className="w-full h-full object-cover"
                            />
                        )}
                        <canvas ref={canvasRef} className="hidden" />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium text-sm transition"
                    >
                        Cancel
                    </button>

                    {capturedImage ? (
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={handleRetake}
                                className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium text-sm transition"
                            >
                                🔄 Retake
                            </button>
                            <button
                                type="button"
                                onClick={handleConfirm}
                                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition shadow-lg shadow-blue-500/30"
                            >
                                ✓ Use Photo
                            </button>
                        </div>
                    ) : (
                        <button
                            type="button"
                            onClick={handleTakeSnap}
                            disabled={!!cameraError}
                            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold text-sm transition flex items-center gap-2 shadow-lg shadow-red-500/30"
                        >
                            📸 Capture Photo
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CameraCaptureModal;
