import React from "react";
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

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

	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 10 },
		visible: { opacity: 1, x: 0, transition: { duration: 1 } },
	};

	return isLoaded ? (
		<div style={{ position: "relative", width: "100%", height: "100%" }}>
			<GoogleMap mapContainerStyle={containerStyle} center={center} zoom={18}>
				<Marker position={center} title='Ministerios - El Camino' />
			</GoogleMap>

			<div
				style={{
					position: "absolute",
					top: "10px",
					left: "10px",
					width: "300px",
					backgroundColor: "rgba(255, 255, 255, 0.9)",
					padding: "15px",
					borderRadius: "4px",
					boxShadow: "0 4px 8px rgba(0,0,0,0.5)",
					zIndex: 1,
					display: "flex",
					flexDirection: "column",
				}}
			>
				<motion.div
					ref={ref1}
					initial='hidden'
					animate={inView1 ? "visible" : "hidden"}
					variants={imageVariantsEntradaDerecha}
					style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
				>
					<h2 style={{ margin: "0 0 10px", fontSize: "18px", color: "#333" }}>Ministerios - El Camino</h2>
					<p style={{ margin: "0 0 10px", fontSize: "14px", color: "#555", textAlign: "justify" }}>
						El camino es una comunidad donde nos reunimos para escuchar la palabra de dios, realizamos diversas actividades para aprender y divertirnos.
					</p>
					<p style={{ margin: "0 0 0px", fontSize: "12px", color: "#888" }}>Campaña del Ebano 1817 Col. UH Vicente Guerrero Del. Iztapalapa, Iztapalapa, Mexico</p>
					<p style={{ margin: "0 0 10px", fontSize: "12px", color: "#888" }}>55 2608 2749</p>
					<img src='/images/mapaelcamino.png' alt='Ministerios - El Camino' style={{ height: "200px", borderRadius: "5px", margin: "10px auto" }} />
				</motion.div>
			</div>
		</div>
	) : null;
}

export default React.memo(MapContainer);
