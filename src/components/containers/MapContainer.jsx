import React from "react";
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";

const containerStyle = {
	width: "100%",
	height: "100%",
};

function MapContainer({ lat, lng }) {
	const { isLoaded } = useJsApiLoader({
		id: "google-map-script",
		googleMapsApiKey: import.meta.env.VITE_GOOGLE_KEY,
	});
	const center = { lat: lat, lng: lng }; // Coordenadas de la CDMX

	return isLoaded ? (
		<div style={{ position: "relative", width: "100%", height: "100%" }}>
			<GoogleMap mapContainerStyle={containerStyle} center={center} zoom={18}>
				<Marker position={center} title='Iglesia - El Camino' />
			</GoogleMap>
			<div
				style={{
					position: "absolute",
					top: "10px",
					left: "10px",
					width: "350px",
					backgroundColor: "rgba(255, 255, 255, 0.9)",
					padding: "15px",
					borderRadius: "10px",
					boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
					zIndex: 1,
				}}
			>
				<h2 style={{ margin: "0 0 10px", fontSize: "18px", color: "#333" }}>Iglesia - El Camino</h2>
				<p style={{ margin: "0 0 10px", fontSize: "14px", color: "#555" }}>
					La Ciudad de México, también conocida como CDMX, es la capital de México y una de las ciudades más grandes y pobladas del mundo. Es un importante centro cultural, financiero y político del
					país.
				</p>
				<p style={{ margin: "0 0 10px", fontSize: "12px", color: "#888" }}>Calle Insurgentes #555,Col Andadores, CDMX</p>
				<img src='/images/app/iglesia.png' alt='Iglesia - El Camino' style={{ width: "100%", borderRadius: "5px" }} />
			</div>
		</div>
	) : null;
}

export default React.memo(MapContainer);
