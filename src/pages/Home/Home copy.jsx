import React, { useState, useEffect, useCallback } from "react";
import AutoPlayLocalVideo from "../../components/containers/AutoPlayLocalVideoCentro";
import { Box, Chip, Divider, Typography } from "@mui/material";
import { scroller } from "react-scroll";
import SliderEventosProximos from "../Eventos/components/sliders/SliderEventosProximos";
import SectionDots from "./sectionsDots"; // Asegúrate de que la ruta sea correcta
import SeccionMinisterios from "./ministerios/SeccionMinisterios";
import SeccionConocenos from "./ministerios/SeccionConocenos";
import SeccionGaleria from "./ministerios/SeccionGaleria";
import MapContainer from "../../components/containers/MapContainer";
import RotatingText from "../../components/atoms/RotatingText";

const Home = () => {
	const [currentSection, setCurrentSection] = useState(1);
	const [lastUpdate, setLastUpdate] = useState(Date.now());
	const [ignoreScroll, setIgnoreScroll] = useState(false);

	const sections = ["seccion1", "seccion2", "seccion3", "seccion4", "seccion5", "seccion6", "seccion7"];

	const handleScroll = useCallback(
		(event) => {
			if (ignoreScroll) {
				return;
			}

			event.preventDefault();
			const now = Date.now();
			if (now - lastUpdate < 1000) {
				return;
			}

			setLastUpdate(now);

			if (event.deltaY > 0) {
				setCurrentSection((prev) => Math.min(prev + 1, sections.length));
			} else {
				setCurrentSection((prev) => Math.max(prev - 1, 1));
			}
		},
		[lastUpdate, ignoreScroll, sections.length]
	);

	useEffect(() => {
		window.addEventListener("wheel", handleScroll, { passive: false });
		return () => {
			window.removeEventListener("wheel", handleScroll);
		};
	}, [handleScroll]);

	useEffect(() => {
		console.log("Current section changed:", currentSection);
		scroller.scrollTo(sections[currentSection - 1], {
			duration: 1000,
			delay: 0,
			smooth: "easeInOutQuart",
			offset: 0, // Ajustar el scroll
		});
	}, [currentSection, sections]);

	return (
		<>
			<SectionDots sections={sections} currentSection={currentSection} />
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
				<AutoPlayLocalVideo videoSrc={"/videos/video.mp4"} />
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

			<Box sx={{ maxWidth: 1200, m: "auto", mx: 5 }}>
				{/* = = = Sección 2 = = = */}
				<Box id='seccion2' sx={{ overflow: "hidden", width: "100%" }}></Box>

				{/* = = = Sección 3 = = = */}
				<Box id='seccion3' sx={{ height: "100vh", overflow: "hidden", width: "100%" }}>
					<Box sx={{ pt: 2.5 }}>
						<Divider textAlign='left'>
							<Chip
								label='Mensajes'
								size='small'
								sx={{ fontSize: "1.3rem", px: 1, py: 2.5 }} // Ajusta el tamaño de la fuente aquí
							/>
						</Divider>
						<Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
							<Box
								component='iframe'
								src='https://www.youtube.com/embed/dQw4w9WgXcQ'
								sx={{
									width: "90%",
									height: "450px",
									border: "none",
									borderRadius: "12px",
									boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
								}}
								allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
								allowFullScreen
							/>
						</Box>
					</Box>
				</Box>

				{/* = = = Sección 4 = = = */}
				<Box id='seccion4' sx={{ height: "100vh", overflow: "hidden", width: "100%" }}>
					<Box sx={{ pt: 2.5 }}>
						<Divider textAlign='left'>
							<Chip
								label='Ministerios'
								size='small'
								sx={{ fontSize: "1.3rem", px: 1, py: 2.5 }} // Ajusta el tamaño de la fuente aquí
							/>
						</Divider>
						<SeccionMinisterios />
					</Box>
				</Box>

				{/* = = = Sección 5 = = = */}
				<Box id='seccion5' sx={{ height: "100vh", overflow: "hidden", width: "100%" }}>
					<Box sx={{ pt: 2.5 }}>
						<Divider textAlign='left'>
							<Chip
								label='Conócenos'
								size='small'
								sx={{ fontSize: "1.3rem", px: 1, py: 2.5 }} // Ajusta el tamaño de la fuente aquí
							/>
						</Divider>
						<SeccionConocenos />
					</Box>
				</Box>

				{/* = = = Sección 6 = = = */}
				<Box id='seccion6' sx={{ height: "100vh", overflow: "hidden", width: "100%" }}>
					<Box sx={{ pt: 2.5 }}>
						<Divider textAlign='left'>
							<Chip
								label='Galería'
								size='small'
								sx={{ fontSize: "1.3rem", px: 1, py: 2.5 }} // Ajusta el tamaño de la fuente aquí
							/>
						</Divider>
						<SeccionGaleria />
					</Box>
				</Box>
				{/* = = = Sección 7 = = = */}
				<Box id='seccion7' sx={{ height: "100vh", overflow: "hidden", width: "100%", pt: 2 }}>
					<Divider textAlign='left'>
						<Chip
							label='Ubicación'
							size='small'
							sx={{ fontSize: "1.3rem", px: 1, py: 2.5 }} // Ajusta el tamaño de la fuente aquí
						/>
					</Divider>
					<Box border={1} borderColor='#E2b753' sx={{ height: { xs: "50vh", sm: "75vh" }, mt: 1, m: 1 }}>
						<MapContainer lat={parseFloat("19.3526324")} lng={parseFloat("-99.0570639")} height='100%' width='100%' />
					</Box>
				</Box>
			</Box>
		</>
	);
};

export default Home;
