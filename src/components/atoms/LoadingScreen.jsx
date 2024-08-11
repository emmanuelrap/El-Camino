import React from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import { keyframes } from "@mui/system";

const gradientAnimation = keyframes`
  0% { background-position: 0% 0%; }
  50% { background-position: 100% 100%; }
  100% { background-position: 0% 0%; }
`;

const letterAnimation = keyframes`
  0% { transform: translateY(10px); opacity: 0; }
  50% { transform: translateY(-5px); opacity: 0.5; }
  100% { transform: translateY(0); opacity: 1; }
`;

const LoadingScreen = () => {
	const text = "C A R G A N D O";

	return (
		<Box
			sx={{
				position: "fixed",
				top: 0,
				left: 0,
				width: "100vw",
				height: "100vh",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				zIndex: 9999,
				background: "#fff",
				backgroundSize: "400% 400%",
				animation: `${gradientAnimation} 15s ease infinite`,
				textAlign: "center",
			}}
		>
			<Box
				sx={{
					bgcolor: "rgba(255, 255, 255, 0.8)", // Fondo semitransparente para el contenedor
					padding: 4,
					borderRadius: 2,
					boxShadow: 3,
				}}
			>
				<CircularProgress
					sx={{
						color: "#f4a261", // Color cálido para el spinner
						marginBottom: 2,
					}}
				/>
				<Typography variant='h5' color='textPrimary' gutterBottom>
					{text.split("").map((char, index) =>
						char !== " " ? (
							<span
								key={index}
								style={{
									display: "inline-block",
									animation: `${letterAnimation} 1s ease-out ${index * 0.1}s forwards`,
								}}
							>
								{char}
							</span>
						) : (
							<span key={index}>&nbsp;</span>
						)
					)}
				</Typography>
				<Typography variant='body2' color='textSecondary'>
					Por favor, espera un momento.
				</Typography>
			</Box>
		</Box>
	);
};

export default LoadingScreen;
