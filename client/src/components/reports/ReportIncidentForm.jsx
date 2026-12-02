import AIAnalysisCard from "../ai/AIAnalysisCard";
import ImageVerificationCard from "../ai/ImageVerificationCard";
import CameraCaptureModal from "./CameraCaptureModal";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { getCategories } from "../../services/categoryService";
import { createReport } from "../../services/reportService";
import { analyzeIncident } from "../../services/aiService";

function ReportIncidentForm() {
    const { t } = useTranslation();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [categories, setCategories] = useState([]);
    const [priority, setPriority] = useState("Medium");

    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);

    const [aiLoading, setAiLoading] = useState(false);
    const [aiResult, setAiResult] = useState(null);
    const [imageResult, setImageResult] = useState(null);

    const [location, setLocation] = useState({
        latitude: "",
        longitude: ""
    });

    const handleCameraCapture = (file, dataUrl) => {
        setImage(file);
        setImagePreview(dataUrl);
    };

    const fetchCategories = async () => {
        try {
            const response = await getCategories();
            setCategories(response.data.data || []);
        } catch (error) {
            console.error("Fetch Categories Error:", error);
            setCategories([]);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const getLocation = () => {
        if (!navigator.geolocation) {
            alert(t("geolocationNotSupported"));
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                });
            },
            () => {
                alert(t("allowLocationPermission"));
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

    const handleAnalyze = async () => {
        if (!title || !description) {
            alert(t("enterTitleDescriptionFirst"));
            return;
        }

        if (!location.latitude || !location.longitude) {
            alert("Please capture your current location before analyzing the report.");
            return;
        }

        try {
            setAiLoading(true);

            const response = await analyzeIncident(title, description, image, location);
            const result = response.data.data;

            setAiResult(result);
            setImageResult(result.imageVerification || null);

            // Intelligent Category Matching
            if (result.category) {
                const aiCatLower = result.category.trim().toLowerCase();

                // 1. Try exact or partial string match
                let matched = categories.find((cat) => {
                    const catLower = cat.name.trim().toLowerCase();
                    return catLower.includes(aiCatLower) || aiCatLower.includes(catLower);
                });

                // 2. Fallback to "Other" category if AI returns "Other", "Traffic", or no exact match
                if (!matched) {
                    matched = categories.find((cat) => cat.name.trim().toLowerCase().includes("other"));
                }

                // 3. Fallback to first category if still not found
                if (!matched && categories.length > 0) {
                    matched = categories[0];
                }

                if (matched) {
                    setCategory(matched._id);
                }
            }

            if (result.priority) {
                setPriority(result.priority);
            }
        } catch (error) {
            console.error("AI Analysis Error:", error);
            alert(t("aiAnalysisFailed"));
        } finally {
            setAiLoading(false);
        }
    };

    const submitReport = async (e) => {
        e.preventDefault();

        if (!aiResult) {
            alert(t("analyzeBeforeSubmit"));
            return;
        }

        if (aiResult?.duplicate?.isDuplicate) {
            const proceed = window.confirm(
                `${t("similarIncidentExists")}\n\n` +
                    `${t("existingReport")}: ${aiResult.duplicate.title}\n` +
                    `${t("similarity")}: ${aiResult.duplicate.similarity}%\n\n` +
                    `${t("submitAnyway")}`
            );

            if (!proceed) return;
        }

        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("priority", priority);
            formData.append("aiAnalysis", JSON.stringify(aiResult));
            formData.append("description", description);
            formData.append("category", category);
            formData.append(
                "location",
                JSON.stringify({
                    latitude: location.latitude,
                    longitude: location.longitude
                })
            );

            if (image) {
                formData.append("images", image);
            }

            await createReport(formData);

            alert(t("reportSubmittedSuccessfully"));

            setTitle("");
            setDescription("");
            setCategory("");
            setPriority("Medium");
            setImage(null);
            setImagePreview(null);
            setAiResult(null);
            setImageResult(null);
            setLocation({
                latitude: "",
                longitude: ""
            });
        } catch (error) {
            console.error("Submit Report Error:", error);
            alert(error.response?.data?.message || t("reportSubmissionFailed"));
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-950 py-10 px-4 sm:px-6 transition-colors">
            <div className="max-w-3xl mx-auto space-y-6">
                {/* Brand Banner */}
                <div className="text-center space-y-2">
                    <span className="px-3.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-cyan-400 font-extrabold text-xs rounded-full border border-blue-200 dark:border-blue-800">
                        🛡️ Citizen Incident Reporter
                    </span>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white">
                        {t("reportIncident")}
                    </h1>
                    <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
                        {t("reportIncidentDescription")}
                    </p>
                </div>

                {/* Form Container */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6">
                    <form onSubmit={submitReport} className="space-y-6">
                        {/* Section 1: Basic Information */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-extrabold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2">
                                📝 Step 1: Incident Details
                            </h3>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                                    {t("incidentTitle")} *
                                </label>
                                <input
                                    type="text"
                                    placeholder={t("incidentTitlePlaceholder")}
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-900 dark:text-white"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                                    {t("description")} *
                                </label>
                                <textarea
                                    rows="4"
                                    placeholder={t("incidentDescriptionPlaceholder")}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-900 dark:text-white"
                                    required
                                />
                            </div>
                        </div>

                        {/* Section 2: Location & Photos */}
                        <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                            <h3 className="text-sm font-extrabold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2">
                                📍 Step 2: Location & Media Proof
                            </h3>

                            {/* GPS Location Button & Badge */}
                            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
                                <div>
                                    <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                        📍 GPS Coordinates
                                    </h4>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                        {location.latitude && location.longitude
                                            ? `Lat: ${parseFloat(location.latitude).toFixed(4)}, Lon: ${parseFloat(location.longitude).toFixed(4)}`
                                            : "No location captured yet."}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={getLocation}
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow-md shadow-blue-500/20 shrink-0"
                                >
                                    {location.latitude ? "✓ Location Captured" : t("getCurrentLocation")}
                                </button>
                            </div>

                            {/* Camera & File Upload */}
                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                                    📷 Photo Proof (Upload file or Snap Live Photo)
                                </label>

                                <div className="flex flex-col sm:flex-row gap-3">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                setImage(file);
                                                setImagePreview(URL.createObjectURL(file));
                                            }
                                        }}
                                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setIsCameraOpen(true)}
                                        className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-extrabold text-xs shadow-md shrink-0 hover:scale-105 transition"
                                    >
                                        📸 Take Photo
                                    </button>
                                </div>

                                {imagePreview && (
                                    <div className="mt-3 relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-blue-500 shadow-md">
                                        <img src={imagePreview} alt="Incident Preview" className="w-full h-full object-cover" />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setImage(null);
                                                setImagePreview(null);
                                            }}
                                            className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center shadow"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Section 3: AI Analysis Trigger */}
                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                            <button
                                type="button"
                                onClick={handleAnalyze}
                                disabled={aiLoading}
                                className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl font-extrabold text-sm shadow-xl shadow-purple-500/25 hover:opacity-95 transition disabled:opacity-60 flex items-center justify-center gap-2"
                            >
                                {aiLoading ? (
                                    <>
                                        <span className="animate-spin text-base">🤖</span>
                                        <span>{t("analyzing")}</span>
                                    </>
                                ) : (
                                    <>
                                        <span className="text-base">🤖</span>
                                        <span>{t("analyzeWithAI")}</span>
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Section 4: AI Analysis Results Cards */}
                        {aiResult && (
                            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 animate-fade-in relative z-10">
                                {aiResult.duplicate &&
                                    (aiResult.duplicate.isDuplicate ? (
                                        <div className="bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-800 rounded-2xl p-4 text-xs space-y-1 text-red-700 dark:text-red-300">
                                            <h4 className="font-extrabold text-sm text-red-700 dark:text-red-300 flex items-center gap-1.5">
                                                ⚠ {t("possibleDuplicateDetected")}
                                            </h4>
                                            <p>
                                                <strong>{t("similarity")}:</strong> {aiResult.duplicate.similarity}%
                                            </p>
                                            <p>
                                                <strong>{t("existingReport")}:</strong> {aiResult.duplicate.title}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-2xl p-3 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                                            ✅ {t("noSimilarIncident")}
                                        </div>
                                    ))}

                                <AIAnalysisCard aiResult={aiResult} />
                                <ImageVerificationCard imageResult={imageResult} />
                            </div>
                        )}

                        {/* Section 5: Category & Priority Selection (Cleanly Staked & Spaced) */}
                        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4 relative z-20">
                            <h3 className="text-sm font-extrabold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2">
                                🏷️ Step 4: Category & Priority
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                        {t("category")} *
                                    </label>
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-xs font-bold text-slate-900 dark:text-white shadow-sm"
                                        required
                                    >
                                        <option value="">{t("selectCategory")}</option>
                                        {categories.map((cat) => (
                                            <option key={cat._id} value={cat._id}>
                                                {cat.icon ? `${cat.icon} ` : ""}{cat.name}
                                            </option>
                                        ))}
                                    </select>
                                    {aiResult && (
                                        <p className="mt-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                                            ✓ Category auto-selected by AI
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                        {t("priority")}
                                    </label>
                                    <select
                                        value={priority}
                                        onChange={(e) => setPriority(e.target.value)}
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-xs font-bold text-slate-900 dark:text-white shadow-sm"
                                    >
                                        <option value="Low">{t("low")}</option>
                                        <option value="Medium">{t("medium")}</option>
                                        <option value="High">{t("high")}</option>
                                        <option value="Critical">{t("critical")}</option>
                                    </select>
                                    {aiResult && (
                                        <p className="mt-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                                            ✓ Priority auto-selected by AI
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Final Submit Button */}
                        <div className="pt-6">
                            <button
                                type="submit"
                                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl font-extrabold text-sm shadow-xl shadow-blue-500/30 transition hover:scale-[1.01]"
                            >
                                🚀 Submit Incident Report
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Camera Modal */}
            <CameraCaptureModal
                isOpen={isCameraOpen}
                onClose={() => setIsCameraOpen(false)}
                onCapture={handleCameraCapture}
            />
        </div>
    );
}

export default ReportIncidentForm;