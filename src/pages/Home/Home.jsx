import React, { useState, useEffect, useCallback } from "react";
import AutoPlayLocalVideo from "../../components/containers/AutoPlayLocalVideoCentro";
import { Box, Chip, Divider } from "@mui/material";
import { scroller } from "react-scroll";
import SliderEventosProximos from "../Eventos/components/sliders/SliderEventosProximos";
import SectionDots from "./sectionsDots"; // Asegúrate de que la ruta sea correcta
import SeccionMinisterios from "./ministerios/SeccionMinisterios";
import SeccionConocenos from "./ministerios/SeccionConocenos";
import SeccionGaleria from "./ministerios/SeccionGaleria";
import MapContainer from "../../components/containers/MapContainer";

const Home = () => {
	const [currentSection, setCurrentSection] = useState(1);
	const [lastUpdate, setLastUpdate] = useState(Date.now());
	const [ignoreScroll, setIgnoreScroll] = useState(false);

	const sections = ["seccion1", "seccion2", "seccion3", "seccion4", "seccion5", "seccion6", "seccion7"];

	const location = { lat: 40.748817, lng: -73.985428 }; // Example: New York, NY
	const details = { name: "Empire State Building", address: "350 5th Ave, New York, NY 10118, USA" };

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
			offset: -65, // Ajustar el scroll
		});
	}, [currentSection, sections]);

	const handleMouseEnterVideo = () => {
		setIgnoreScroll(true);
	};

	const handleMouseLeaveVideo = () => {
		setIgnoreScroll(false);
	};

	return (
		<>
			<SectionDots sections={sections} currentSection={currentSection} />
			{/* Sección 1 */}
			<Box id='seccion1' sx={{ height: "100vh", overflow: "hidden", width: "100%" }}>
				<AutoPlayLocalVideo videoSrc={"/videos/video.mp4"} />
				<Box
					position='absolute'
					top='0'
					left='0'
					width='100%'
					height='100%'
					sx={{
						background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0))",
						zIndex: 1,
					}}
				/>
			</Box>

			<Box sx={{ maxWidth: 1200, m: "auto" }}>
				{/* = = = Sección 2 = = = */}
				<Box id='seccion2' sx={{ height: "88vh", overflow: "hidden", width: "100%" }}>
					<Box sx={{ pt: 2.5 }}>
						<Divider textAlign='left'>
							<Chip
								label='Próximos Eventos'
								size='small'
								sx={{ fontSize: "1.3rem", px: 1, py: 2.5 }} // Ajusta el tamaño de la fuente aquí
							/>
						</Divider>
						<SliderEventosProximos />
						<Box sx={{ display: "flex", justifyContent: "center", transition: "transform 0.3s ease-in-out", "&:hover": { transform: "scale(1.01)" } }}>
							<img src='/images/eventos/eventoPrincipal.png' alt='Evento Principal' style={{ marginLeft: "31px", marginRight: "31px", maxHeight: "150px", width: "100%", borderRadius: "12px" }} />
						</Box>
					</Box>
				</Box>

				{/* = = = Sección 3 = = = */}
				<Box id='seccion3' sx={{ height: "88vh", overflow: "hidden", width: "100%" }}>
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
									height: "470px",
									border: "none",
									borderRadius: "12px",
									boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
								}}
								allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
								allowFullScreen
								onMouseEnter={handleMouseEnterVideo}
								onMouseLeave={handleMouseLeaveVideo}
							/>
						</Box>
					</Box>
				</Box>

				{/* = = = Sección 4 = = = */}
				<Box id='seccion4' sx={{ height: "88vh", overflow: "hidden", width: "100%" }}>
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
				<Box id='seccion5' sx={{ height: "88vh", overflow: "hidden", width: "100%" }}>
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
				<Box id='seccion6' sx={{ height: "88vh", overflow: "hidden", width: "100%" }}>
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
				<Box id='seccion7' sx={{ height: "88vh", overflow: "hidden", width: "100%" }}>
					<Divider textAlign='left'>
						<Chip
							label='Ubicación'
							size='small'
							sx={{ fontSize: "1.3rem", px: 1, py: 2.5 }} // Ajusta el tamaño de la fuente aquí
						/>
					</Divider>
					<Box border={1} borderColor='#E2b753' sx={{ height: { xs: "50vh", sm: "80vh" }, mt: 1, m: 1 }}>
						<MapContainer lat={parseFloat("19.3526324")} lng={parseFloat("-99.0570639")} height='100%' width='100%' />
					</Box>
				</Box>
			</Box>
		</>
	);
};

export default Home;
