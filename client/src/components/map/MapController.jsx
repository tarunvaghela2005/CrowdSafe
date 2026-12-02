import { useEffect } from "react";
import { useMap } from "react-leaflet";

function MapController({ userLocation }) {

    const map = useMap();

    useEffect(() => {

        if (userLocation) {

            map.flyTo(
                [
                    userLocation.latitude,
                    userLocation.longitude
                ],
                15
            );

        }

    }, [userLocation, map]);

    return null;
}

export default MapController;