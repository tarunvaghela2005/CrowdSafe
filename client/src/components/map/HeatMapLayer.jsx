import { useEffect } from "react";
import { useMap } from "react-leaflet";
import "leaflet.heat";


function HeatMapLayer({ reports }) {


    const map = useMap();



    useEffect(() => {


        if (!reports || reports.length === 0) {

            return;

        }



        if (!window.L || !window.L.heatLayer) {

            console.log(
                "HeatLayer not loaded"
            );

            return;

        }




        const heatPoints = reports

            .filter(report =>

                report.location &&

                report.location.latitude &&

                report.location.longitude

            )

            .map(report => [

                report.location.latitude,

                report.location.longitude,

                0.8

            ]);





        if (heatPoints.length === 0) {

            return;

        }






        const heatLayer = window.L.heatLayer(

            heatPoints,

            {

                radius: 40,

                blur: 25,

                maxZoom: 17

            }

        );





        heatLayer.addTo(map);






        return () => {


            if (map && map.hasLayer(heatLayer)) {

                map.removeLayer(heatLayer);

            }


        };



    }, [reports, map]);



    return null;

}


export default HeatMapLayer;