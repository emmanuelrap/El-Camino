import { Box, IconButton } from "@mui/material";
import React, { useState, useEffect, useRef } from "react";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";

const ContenedorVideo = ({ src, borde }) => {
	const [isMuted, setIsMuted] = useState(true);
	const videoRef = useRef(null);

	const toggleMute = () => {
		setIsMuted((prev) => !prev);
	};

	return (
		<Box
			sx={{
				width: "100%",
				height: "100%",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				overflow: "hidden",
				borderRadius: borde,
				position: "relative", // Asegura que el contenedor sea el contexto de la posición absoluta del botón
			}}
		>
			<video ref={videoRef} autoPlay muted={isMuted} loop style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: borde }}>
				<source src={src} type='video/mp4' />
			</video>
			<IconButton
				onClick={toggleMute}
				sx={{
					position: "absolute",
					bottom: 20,
					right: 20,
					backgroundColor: "rgba(0, 0, 0, 0.5)",
					color: "#fff",
					"&:hover": {
						backgroundColor: "rgba(0, 0, 0, 0.7)",
					},
					zIndex: 2,
				}}
			>
				{isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
			</IconButton>
		</Box>
	);
};

export default ContenedorVideo;
