import React, { useState, useEffect, useCallback } from "react";
import AutoPlayLocalVideoCentro from "../../components/containers/AutoPlayLocalVideoCentro";
import { Box, Chip, Divider, Grid, Paper, Stack, Typography } from "@mui/material";
import image1 from "/images/nosotros/nosotros1.png";
import image2 from "/images/nosotros/nosotros2.png";
import image3 from "/images/nosotros/nosotros3.png";
import image4 from "/images/nosotros/nosotros.jpg";
import Seccion2 from "./secciones/Seccion2";
import Seccion3 from "./secciones/Seccion3";
import Seccion4 from "./secciones/Seccion4";
import Footer from "../../components/molecules/Footer";

const Home = () => {
	return (
		<>
			{/* Sección 1 */}
			<Box
				id='seccion1'
				sx={{
					height: "100vh",
					overflow: "hidden",
					width: "100%",
					position: "relative", // Asegura que los elementos posicionados internamente respeten este contexto
				}}
			>
				<AutoPlayLocalVideoCentro videoSrc={"/videos/video.mp4"} />
				{/* Capa con gradiente y opacidad */}
				<Box
					position='absolute'
					top='0'
					left='0'
					width='100%'
					height='20%'
					sx={{
						background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0))",
						zIndex: 1,
					}}
				/>{" "}
				<Box
					position='absolute'
					bottom='0'
					left='0'
					width='100%'
					height='50%'
					sx={{
						background: "linear-gradient(to top, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0))",
						zIndex: 1,
					}}
				/>
				{/* Contenido con texto */}
				<Box sx={{ position: "absolute", bottom: 50, left: 80, color: "#fff", zIndex: 2 }}>
					<Typography>BIENVENIDO A TU COMUNIDAD</Typography>
					<Typography variant='h2'>Sí y Amén</Typography>
				</Box>
			</Box>
			{/* SECCION 1 */}
			<Box sx={{ maxWidth: 1200, m: "auto", my: 8 }}>
				<Stack direction={"column"} sx={{ mx: "auto", textAlign: "center", maxWidth: 800 }}>
					<Typography sx={{ mt: 5, mb: 5 }}>#PORSUESPÍRITU</Typography>
					<Typography sx={{ mb: 5 }}>
						Dios quiere bendecirnos más de lo que nosotros queremos ser bendecidos por él. Quiere darnos vidas de auténtica abundancia, y esto se encuentra en una comunión viva, profunda y creciente
						con él. Entonces, la vida cristiana se trata de hallar nuestro propósito, sentido y destino en la dependencia de Dios; no por fuerza o poder humanos
					</Typography>
					<Typography sx={{ ontFamily: "cursive", fontSize: "2rem", fontStyle: "italic", fontWeight: "bold", color: "#333" }}>Carlos Zambrano</Typography>
				</Stack>
			</Box>

			{/* SECCION 2 - Imagenes */}
			<Seccion2 />
			<br />
			<br />
			{/* SECCION 3 - Horario */}
			<Seccion3 />
			<br />
			{/* SECCION 4 - Cedes */}
			<Seccion4 />
			<br />
			<br />
			<Footer />
		</>
	);
};

export default Home;
