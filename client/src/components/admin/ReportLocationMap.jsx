import L from "leaflet";
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMap
} from "react-leaflet";

import { useEffect } from "react";

import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";


delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});


// Fix Leaflet rendering inside modal
function ResizeMap() {

    const map = useMap();

    useEffect(() => {

        setTimeout(() => {
            map.invalidateSize();
        }, 300);

    }, [map]);


    return null;
}



function ReportLocationMap({ report }) {

    if (!report?.location) return null;


    const position = [
        report.location.latitude,
        report.location.longitude
    ];


    return (

        <MapContainer
            center={position}
            zoom={15}
            scrollWheelZoom={false}
            style={{
                height: "280px",
                width: "100%",
                borderRadius: "12px"
            }}
        >

            <ResizeMap />


            <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />


            <Marker position={position}>

                <Popup>

                    <strong>
                        {report.title}
                    </strong>

                    <br />

                    {report.description}

                </Popup>

            </Marker>


        </MapContainer>

    );

}


export default ReportLocationMap;