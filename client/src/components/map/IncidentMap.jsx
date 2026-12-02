import { useEffect, useState, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
window.L = L;

import "leaflet/dist/leaflet.css";

import MapController from "./MapController";
import HeatMapLayer from "./HeatMapLayer";
import RoutingControl from "./RoutingControl";
import NearbyMarkers from "./NearbyMarkers";
import SafeRouteSearch from "./SafeRouteSearch";

import { pendingIcon, verifiedIcon, resolvedIcon, userIcon } from "./MarkerIcons";
import { calculateDistance } from "./MapUtils";
import { getReports } from "../../services/mapService";
import { getSettings } from "../../services/settingsService";

function IncidentMap() {
    const [reports, setReports] = useState([]);
    const [nearbyReports, setNearbyReports] = useState([]);
    const [userLocation, setUserLocation] = useState(null);
    const [destination, setDestination] = useState(null);
    const [detourWaypoint, setDetourWaypoint] = useState(null);
    const [routeDetails, setRouteDetails] = useState(null);
    const [appSettings, setAppSettings] = useState(() => getSettings());

    // "loading" | "granted" | "denied" | "unsupported"
    const [locationStatus, setLocationStatus] = useState("loading");

    // Sync state whenever settings change globally (e.g. GPS toggled ON/OFF)
    useEffect(() => {
        const handleSettingsChange = () => {
            const updated = getSettings();
            setAppSettings(updated);
            // If GPS was just turned ON, reset status so map re-attempts location
            if (updated.locationAccess) {
                setLocationStatus("loading");
                setUserLocation(null);
            }
        };
        window.addEventListener("crowdSafeSettingsChanged", handleSettingsChange);
        return () => {
            window.removeEventListener("crowdSafeSettingsChanged", handleSettingsChange);
        };
    }, []);

    // activeStartLocation is ONLY the real GPS fix — never a hardcoded fallback
    const activeStartLocation = userLocation;

    useEffect(() => {
        const loadReports = async () => {
            try {
                const response = await getReports();
                setReports(response.data.data || []);
            } catch (error) {
                console.log("Report Loading Error:", error);
            }
        };
        loadReports();
    }, []);

    // Geolocation tracking - respects locationAccess setting
    useEffect(() => {
        let watchId;

        if (!navigator.geolocation) {
            setLocationStatus("unsupported");
            return;
        }

        if (appSettings.locationAccess) {
            setLocationStatus("loading");
            watchId = navigator.geolocation.watchPosition(
                (position) => {
                    const location = {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    };
                    setUserLocation(location);
                    setLocationStatus("granted");

                    const nearby = reports.filter(
                        (report) =>
                            report.status !== "Rejected" &&
                            report.location &&
                            report.location.latitude &&
                            report.location.longitude &&
                            calculateDistance(
                                location.latitude,
                                location.longitude,
                                report.location.latitude,
                                report.location.longitude
                            ) <= 5
                    );

                    setNearbyReports(nearby);
                },
                (error) => {
                    console.log("Location Error:", error);
                    setLocationStatus("denied");
                    setUserLocation(null);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        } else {
            setUserLocation(null);
            setLocationStatus("denied");
        }

        return () => {
            if (watchId) {
                navigator.geolocation.clearWatch(watchId);
            }
        };
    }, [reports, appSettings.locationAccess]);

    // Apply Settings Filters & NEVER render Rejected reports on live map feed
    const displayedReports = reports.filter((report) => {
        if (!report.location || !report.location.latitude || !report.location.longitude) return false;

        // NEVER render Rejected reports on the map
        if (report.status === "Rejected") return false;

        // 1. Verified Incidents Only setting
        if ((appSettings.verifiedOnly || appSettings.mapView === "Verified Incidents") && report.status !== "Verified") {
            return false;
        }

        // 2. Nearby Incidents View setting (within 25km radius) — only if we have real GPS
        if (appSettings.mapView === "Nearby Incidents" && activeStartLocation) {
            const dist = calculateDistance(
                activeStartLocation.latitude,
                activeStartLocation.longitude,
                report.location.latitude,
                report.location.longitude
            );
            if (dist > 25) return false;
        }

        return true;
    });

    // Detect nearby high-risk hazard alerts - ONLY for VERIFIED active reports (NEVER Rejected or Pending!)
    const highRiskNearbyAlert = appSettings.nearbyAlerts && activeStartLocation
        ? reports.find((inc) => {
              if (!inc.location || !inc.location.latitude) return false;

              // MUST ONLY alert on admin-Verified incidents (never Rejected or unverified Pending reports)
              if (inc.status !== "Verified") return false;

              const dist = calculateDistance(
                  activeStartLocation.latitude,
                  activeStartLocation.longitude,
                  inc.location.latitude,
                  inc.location.longitude
              );
              return dist <= 3.0 && (inc.aiAnalysis?.riskScore >= 70 || inc.priority === "Critical" || inc.priority === "High");
          })
        : null;

    const getMarkerIcon = (status) => {
        if (status === "Verified") return verifiedIcon;
        if (status === "Resolved") return resolvedIcon;
        return pendingIcon;
    };

    const handleRouteSelection = ({ destination, isSafeRerouted, detourWaypoint }) => {
        setDestination(destination);
        if (!destination) {
            setRouteDetails(null);
            setDetourWaypoint(null);
            return;
        }

        if (isSafeRerouted && detourWaypoint) {
            setDetourWaypoint(detourWaypoint);
        } else {
            setDetourWaypoint(null);
        }
    };

    const handleRouteFound = useCallback((details) => {
        setRouteDetails(details);
    }, []);

    // --- Location status banners (shown instead of or above the map) ---
    const renderLocationBanner = () => {
        if (locationStatus === "loading") {
            return (
                <div className="p-4 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-2xl flex items-center gap-3 text-blue-700 dark:text-blue-300 text-sm font-semibold animate-pulse">
                    <span className="text-xl animate-spin">📡</span>
                    <span>Detecting your GPS location... Please allow location access when prompted.</span>
                </div>
            );
        }
        if (locationStatus === "denied") {
            return (
                <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-2xl text-amber-800 dark:text-amber-300 text-sm font-semibold space-y-2">
                    <div className="flex items-center gap-2">
                        <span className="text-xl">⚠️</span>
                        <span className="font-bold">Location Access Required</span>
                    </div>
                    <p className="text-xs font-medium opacity-90">
                        The map needs your real GPS location to show nearby incidents, calculate safe routes, and send accurate alerts.
                        Please enable Location Access in your browser settings or in the app <strong>Settings → Location Access</strong>.
                    </p>
                </div>
            );
        }
        if (locationStatus === "unsupported") {
            return (
                <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-800 rounded-2xl text-red-700 dark:text-red-300 text-sm font-semibold flex items-center gap-3">
                    <span className="text-xl">❌</span>
                    <span>Geolocation is not supported by your browser. Please use a modern browser to access the map.</span>
                </div>
            );
        }
        return null;
    };

    // Don't render the map until we have a real GPS fix
    const isMapReady = locationStatus === "granted" && activeStartLocation;

    return (
        <div className="w-full space-y-6">
            {/* Location status banners */}
            {renderLocationBanner()}

            {/* Nearby Risk Alert Banner - Active ONLY for Admin-VERIFIED incidents */}
            {isMapReady && highRiskNearbyAlert && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-600 dark:text-red-300 flex items-center justify-between text-xs font-semibold shadow-md animate-pulse">
                    <div className="flex items-center gap-3">
                        <span className="text-xl">⚠️</span>
                        <div>
                            <p className="font-bold text-sm">Verified High-Risk Hazard Alert!</p>
                            <p className="opacity-90">
                                "{highRiskNearbyAlert.title}" was verified within 3km of your area. Drive carefully or search a safe detour route.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Safe Route Search Bar — only shown when map is ready */}
            {isMapReady && (
                <SafeRouteSearch
                    onRouteSelect={handleRouteSelection}
                    activeIncidents={displayedReports}
                    userLocation={activeStartLocation}
                />
            )}

            {/* Main Map + Side Directions Panel */}
            {isMapReady ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Leaflet Map Area */}
                <div className={`${destination ? "lg:col-span-8" : "lg:col-span-12"} relative z-10 rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 transition-all duration-300`}>
                    <MapContainer
                        center={[
                            activeStartLocation.latitude,
                            activeStartLocation.longitude
                        ]}
                        zoom={13}
                        className="h-[520px] w-full"
                    >
                        <MapController userLocation={activeStartLocation} />

                        <TileLayer
                            attribution="&copy; OpenStreetMap contributors"
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        <HeatMapLayer reports={displayedReports} />

                        {displayedReports.map((report) => (
                            <Marker
                                key={report._id}
                                position={[
                                    report.location.latitude,
                                    report.location.longitude
                                ]}
                                icon={getMarkerIcon(report.status)}
                            >
                                <Popup>
                                    <div className="p-1">
                                        <h3 className="font-bold text-slate-800">{report.title}</h3>
                                        <p className="text-xs text-slate-600 my-1">{report.description}</p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                                                Status: {report.status}
                                            </span>
                                            {report.priority && (
                                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                                                    Priority: {report.priority}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}

                        {destination && (
                            <RoutingControl
                                start={activeStartLocation}
                                end={destination}
                                detour={detourWaypoint}
                                onRouteFound={handleRouteFound}
                            />
                        )}

                        {/* Live User Location Marker */}
                        {appSettings.locationAccess && userLocation && (
                            <Marker
                                position={[
                                    activeStartLocation.latitude,
                                    activeStartLocation.longitude
                                ]}
                                icon={userIcon}
                            >
                                <Popup>📍 Your Live Location</Popup>
                            </Marker>
                        )}

                        {/* Destination Marker */}
                        {destination && (
                            <Marker
                                position={[
                                    destination.latitude,
                                    destination.longitude
                                ]}
                            >
                                <Popup>🎯 {destination.name}</Popup>
                            </Marker>
                        )}

                        <NearbyMarkers
                            nearbyReports={nearbyReports}
                            userLocation={activeStartLocation}
                            getMarkerIcon={getMarkerIcon}
                            calculateDistance={calculateDistance}
                        />
                    </MapContainer>
                </div>

                {/* Side Directions Panel */}
                {destination && (
                    <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col h-[520px] overflow-hidden animate-fade-in">
                        {/* Header */}
                        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-3">
                            <div className="flex items-center justify-between">
                                <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                    🧭 GPS Navigation
                                </span>
                                {detourWaypoint ? (
                                    <span className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[10px] rounded-full">
                                        🛡️ Safe Detour
                                    </span>
                                ) : (
                                    <span className="px-2.5 py-0.5 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-[10px] rounded-full">
                                        ✅ Direct Route
                                    </span>
                                )}
                            </div>

                            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2 truncate">
                                🎯 {destination.name?.split(",")[0]}
                            </h3>

                            <div className="flex items-center gap-3 mt-3">
                                <div className="px-3 py-1 bg-blue-600 text-white rounded-xl font-extrabold text-sm shadow-md">
                                    ⏱️ {routeDetails?.timeMin || "--"} mins
                                </div>
                                <div className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl font-extrabold text-sm border border-slate-200 dark:border-slate-700">
                                    📏 {routeDetails?.distanceKm || "--"} km
                                </div>
                            </div>
                        </div>

                        {/* Step-by-Step GPS Directions List */}
                        <div className="flex-1 overflow-y-auto pr-1 space-y-2">
                            <h4 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                Turn-by-Turn GPS Directions:
                            </h4>

                            {routeDetails && routeDetails.steps && routeDetails.steps.length > 0 ? (
                                routeDetails.steps.map((step, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 transition hover:bg-blue-50/50 dark:hover:bg-slate-800"
                                    >
                                        <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                                            {idx + 1}
                                        </span>
                                        <p className="flex-1 leading-snug">{step}</p>
                                    </div>
                                ))
                            ) : (
                                <div className="py-12 text-center text-slate-400">
                                    <div className="animate-spin text-2xl mb-2">🧭</div>
                                    <p className="text-xs font-medium">Calculating GPS route & directions...</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
            ) : (
                /* Placeholder skeleton shown while waiting for GPS */
                locationStatus === "loading" && (
                    <div className="h-[520px] rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center gap-4 text-slate-500 dark:text-slate-400">
                        <span className="text-5xl animate-spin">🌐</span>
                        <p className="text-sm font-semibold">Waiting for GPS location...</p>
                        <p className="text-xs text-slate-400 dark:text-slate-500">Please allow location access in your browser to load the map.</p>
                    </div>
                )
            )}
        </div>
    );
}

export default IncidentMap;