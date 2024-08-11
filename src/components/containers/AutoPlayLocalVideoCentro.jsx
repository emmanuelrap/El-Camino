import React, { useState } from "react";
import IconButton from "@mui/material/IconButton";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import { Box } from "@mui/material";

const AutoPlayLocalVideoCenter = ({ videoSrc }) => {
	const [isMuted, setIsMuted] = useState(true);

	const toggleMute = () => {
		setIsMuted((prev) => !prev);
	};

	return (
		<Box
			className='video-container'
			sx={{
				position: "relative",
				width: "100%",
				height: "100%",
				overflow: "hidden",
			}}
		>
			<video
				style={{
					position: "absolute",
					top: 0,
					left: 0,
					width: "100%",
					height: "100%",
					objectFit: "cover", // Escalar el video para cubrir el contenedor sin deformación
					objectPosition: "center", // Centrar el video dentro del contenedor
				}}
				autoPlay
				muted={isMuted}
				loop
			>
				<source src={videoSrc} type='video/mp4' />
				{/* Your browser does not support the video tag. */}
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
				}}
			>
				{isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
			</IconButton>
		</Box>
	);
};

export default AutoPlayLocalVideoCenter;
