import { useState } from "react";
import { calculateDistance } from "./MapUtils";

function SafeRouteSearch({ onRouteSelect, activeIncidents = [], userLocation }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [routeWarning, setRouteWarning] = useState(null);
    const [hasActiveRoute, setHasActiveRoute] = useState(false);

    // Geocoding Nominatim Search with local India bounding & proximity sorting
    const handleSearch = async (e) => {
        if (e) e.preventDefault();
        if (!query.trim()) return;

        try {
            setLoading(true);

            // Bounding box parameters around user location
            let viewboxParam = "";
            if (userLocation && userLocation.latitude && userLocation.longitude) {
                const minLon = userLocation.longitude - 1.5;
                const maxLat = userLocation.latitude + 1.5;
                const maxLon = userLocation.longitude + 1.5;
                const minLat = userLocation.latitude - 1.5;
                viewboxParam = `&viewbox=${minLon},${maxLat},${maxLon},${minLat}&bounded=0`;
            }

            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
                    query
                )}&countrycodes=in${viewboxParam}&limit=5`
            );
            const data = await response.json();

            let sortedResults = data || [];
            if (userLocation && userLocation.latitude && sortedResults.length > 1) {
                sortedResults = sortedResults.sort((a, b) => {
                    const distA = calculateDistance(
                        userLocation.latitude,
                        userLocation.longitude,
                        parseFloat(a.lat),
                        parseFloat(a.lon)
                    );
                    const distB = calculateDistance(
                        userLocation.latitude,
                        userLocation.longitude,
                        parseFloat(b.lat),
                        parseFloat(b.lon)
                    );
                    return distA - distB;
                });
            }

            setResults(sortedResults);

            if (sortedResults.length > 0) {
                selectDestination(sortedResults[0]);
            }
        } catch (error) {
            console.error("Geocoding Search Error:", error);
        } finally {
            setLoading(false);
        }
    };

    const selectDestination = (place) => {
        const destCoords = {
            latitude: parseFloat(place.lat),
            longitude: parseFloat(place.lon),
            name: place.display_name
        };

        setResults([]);
        setHasActiveRoute(true);

        const hazard = activeIncidents.find((inc) => {
            if (!inc.location || !inc.location.latitude) return false;
            if (inc.status === "Rejected") return false;

            const distToHazard = calculateDistance(
                destCoords.latitude,
                destCoords.longitude,
                inc.location.latitude,
                inc.location.longitude
            );
            return distToHazard <= 2.5 && (inc.aiAnalysis?.riskScore >= 70 || inc.priority === "Critical" || inc.priority === "High");
        });

        if (hazard) {
            setRouteWarning({
                isInsecure: true,
                message: `⚠️ Hazard Alert near destination: "${hazard.title}" (${hazard.priority} Risk). Automatically rerouted to a safe alternative detour!`,
                incident: hazard
            });

            const detourOffsetLat = destCoords.latitude + 0.012;
            const detourOffsetLng = destCoords.longitude + 0.012;

            onRouteSelect({
                destination: destCoords,
                isSafeRerouted: true,
                detourWaypoint: { latitude: detourOffsetLat, longitude: detourOffsetLng },
                hazard: hazard
            });
        } else {
            setRouteWarning({
                isInsecure: false,
                message: "✅ Destination route is clear and verified safe!"
            });

            onRouteSelect({
                destination: destCoords,
                isSafeRerouted: false,
                detourWaypoint: null,
                hazard: null
            });
        }
    };

    const handleClearRoute = () => {
        setQuery("");
        setResults([]);
        setRouteWarning(null);
        setHasActiveRoute(false);
        onRouteSelect({
            destination: null,
            isSafeRerouted: false,
            detourWaypoint: null,
            hazard: null
        });
    };

    return (
        <div className="w-full mb-6 relative z-30">
            {/* Search Form */}
            <form onSubmit={handleSearch} className="relative flex items-center gap-2">
                <div className="relative flex-1">
                    <span className="absolute left-4 top-3.5 text-slate-400">🔍</span>
                    <input
                        type="text"
                        placeholder="Search destination..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full pl-11 pr-10 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl shadow-sm outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-800 dark:text-white"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={handleClearRoute}
                            className="absolute right-3 top-3 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                        >
                            ✕
                        </button>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md transition shrink-0"
                >
                    {loading ? "Searching..." : "Find Route"}
                </button>
            </form>

            {/* Results Dropdown */}
            {results.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 max-h-60 overflow-y-auto">
                    {results.map((place) => (
                        <div
                            key={place.place_id}
                            onClick={() => selectDestination(place)}
                            className="p-3 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer border-b border-slate-100 dark:border-slate-700/50 last:border-0 text-xs font-medium text-slate-800 dark:text-slate-200"
                        >
                            📍 {place.display_name}
                        </div>
                    ))}
                </div>
            )}

            {/* Safe Rerouting Status Warning Banner */}
            {routeWarning && (
                <div
                    className={`mt-3 p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between shadow-sm animate-fade-in ${
                        routeWarning.isInsecure
                            ? "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300"
                            : "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                    }`}
                >
                    <div className="flex items-center gap-2">
                        <span>{routeWarning.isInsecure ? "🛡️" : "✅"}</span>
                        <p>{routeWarning.message}</p>
                    </div>

                    {hasActiveRoute && (
                        <button
                            type="button"
                            onClick={handleClearRoute}
                            className="px-2.5 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-[10px] font-extrabold hover:bg-slate-300 transition shrink-0"
                        >
                            Clear Route ✕
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

export default SafeRouteSearch;
