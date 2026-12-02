import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

function RoutingControl({ start, end, detour, onRouteFound }) {
    const map = useMap();
    const routingControlRef = useRef(null);

    useEffect(() => {
        if (!start || !end || !map) {
            return;
        }

        // Remove previous route safely
        if (routingControlRef.current) {
            try {
                map.removeControl(routingControlRef.current);
            } catch (error) {
                console.log("Routing cleanup:", error);
            }
            routingControlRef.current = null;
        }

        const waypoints = [L.latLng(start.latitude, start.longitude)];

        if (detour && detour.latitude && detour.longitude) {
            waypoints.push(L.latLng(detour.latitude, detour.longitude));
        }

        waypoints.push(L.latLng(end.latitude, end.longitude));

        const routingControl = L.Routing.control({
            waypoints: waypoints,
            routeWhileDragging: false,
            draggableWaypoints: false,
            addWaypoints: false,
            fitSelectedRoutes: true,
            show: false,
            createMarker: () => null,
            lineOptions: {
                styles: [
                    {
                        color: detour ? "#10b981" : "#2563eb", // Emerald green for safe detour, royal blue for direct
                        weight: 6,
                        opacity: 0.85
                    }
                ]
            }
        });

        routingControl.on("routesfound", (e) => {
            const routes = e.routes;
            if (routes && routes.length > 0 && onRouteFound) {
                const summary = routes[0].summary || {};
                const instructions = routes[0].instructions || [];

                onRouteFound({
                    distanceKm: (summary.totalDistance / 1000).toFixed(2),
                    timeMin: Math.round(summary.totalTime / 60) || 1,
                    steps: instructions.map((inst) => inst.text),
                    isDetour: Boolean(detour)
                });
            }
        });

        routingControl.addTo(map);
        routingControlRef.current = routingControl;

        return () => {
            if (routingControlRef.current) {
                try {
                    map.removeControl(routingControlRef.current);
                } catch (error) {
                    console.log("Route remove error:", error);
                }
                routingControlRef.current = null;
            }
        };
    }, [map, start, end, detour, onRouteFound]);

    return null;
}

export default RoutingControl;