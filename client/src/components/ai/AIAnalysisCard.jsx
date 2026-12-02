function AIAnalysisCard({ aiResult }) {
    if (!aiResult) return null;

    return (
        <div className="bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-900/60 rounded-2xl shadow-md p-5 mt-5 space-y-4">
            {/* Header */}
            <div className="flex items-center gap-2">
                <div className="bg-purple-100 dark:bg-purple-950 p-2 rounded-full text-lg">
                    🤖
                </div>
                <h2 className="text-lg font-extrabold text-purple-700 dark:text-purple-300">
                    AI Incident Analysis
                </h2>
            </div>

            {/* Location Verification Badge */}
            {aiResult.locationVerification && (
                <div className="p-3.5 rounded-2xl border text-xs font-semibold shadow-sm transition">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                        📍 Location Consistency Verification
                    </p>
                    {aiResult.locationVerification.isConsistent ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-extrabold rounded-full border border-emerald-300 dark:border-emerald-800">
                            ✅ Location Verified (GPS matches description)
                        </span>
                    ) : (
                        <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800 rounded-xl space-y-1 text-red-700 dark:text-red-300">
                            <p className="font-extrabold text-xs flex items-center gap-1.5">
                                ⚠️ Location Mismatch Alert!
                            </p>
                            <p className="text-[11px] leading-relaxed">
                                {aiResult.locationVerification.reason ||
                                    `Reported landmark (${aiResult.locationVerification.detectedLandmark || "mentioned area"}) differs from live GPS coordinates.`}
                            </p>
                        </div>
                    )}
                </div>
            )}

            {/* Category */}
            <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                    Suggested Category
                </p>
                <p className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {aiResult.category}
                </p>
            </div>

            {/* Priority */}
            <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-1">
                    Suggested Priority
                </p>
                <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold shadow-sm ${
                        aiResult.priority === "Critical"
                            ? "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300"
                            : aiResult.priority === "High"
                            ? "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300"
                            : aiResult.priority === "Medium"
                            ? "bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300"
                            : "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                    }`}
                >
                    {aiResult.priority}
                </span>
            </div>

            {/* Confidence Progress Bar */}
            <div>
                <div className="flex justify-between mb-1 text-xs font-bold">
                    <p className="text-slate-500 dark:text-slate-400">Confidence</p>
                    <p className="text-slate-900 dark:text-white">{aiResult.confidence}%</p>
                </div>

                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div
                        className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${aiResult.confidence}%` }}
                    ></div>
                </div>
            </div>

            {/* Fake Report Probability */}
            <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                    Fake Report Probability
                </p>
                <p
                    className={`text-sm font-black mt-0.5 ${
                        aiResult.fakeReportProbability === "High"
                            ? "text-red-600 dark:text-red-400"
                            : "text-emerald-600 dark:text-emerald-400"
                    }`}
                >
                    {aiResult.fakeReportProbability} ({aiResult.fakeProbability ?? 10}%)
                </p>
            </div>

            {/* Summary */}
            <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Summary</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{aiResult.summary}</p>
            </div>

            {/* Reason */}
            <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Reason & Verification Notes</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{aiResult.reason}</p>
            </div>
        </div>
    );
}

export default AIAnalysisCard;