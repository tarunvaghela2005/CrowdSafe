import { Marker, Popup } from "react-leaflet";

function NearbyMarkers({
    nearbyReports,
    userLocation,
    getMarkerIcon,
    calculateDistance
}) {

    return (

        <>

            {nearbyReports.map((report) => (

                <Marker
                    key={report._id}
                    position={[
                        report.location.latitude,
                        report.location.longitude
                    ]}
                    icon={getMarkerIcon(report.status)}
                >

                    <Popup>

                        <h3>{report.title}</h3>

                        <p>
                            Status: {report.status}
                        </p>

                        <p>
                            Priority: {report.priority}
                        </p>

                        <p>
                            Distance: {

                                calculateDistance(
                                    userLocation.latitude,
                                    userLocation.longitude,
                                    report.location.latitude,
                                    report.location.longitude
                                )

                            } KM
                        </p>

                        <p>
                            {report.location.address}
                        </p>

                    </Popup>

                </Marker>

            ))}

        </>

    );

}

export default NearbyMarkers;