import React, { useState } from "react";
import AutoPlayLocalVideoCentro from "../../components/containers/AutoPlayLocalVideoCentro";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Seccion2 from "./secciones/Seccion2";
import Seccion3 from "./secciones/Seccion3";
import Seccion4 from "./secciones/Seccion4";
import Footer from "../../components/molecules/Footer";

const Home = () => {
	const [ref1, inView1] = useInView({ threshold: 0.3 });
	const [ref2, inView2] = useInView({ threshold: 0.3 });
	const [ref3, inView3] = useInView({ threshold: 0.3 });
	const [ref4, inView4] = useInView({ threshold: 0.3 });
	const [ref5, inView5] = useInView({ threshold: 0.3 });

	const textVariants1 = {
		hidden: { opacity: 0, y: 50 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	const textVariants2 = {
		hidden: { opacity: 0, y: 100 },
		visible: { opacity: 1, y: 0, transition: { duration: 2.5 } },
	};

	return (
		<Box sx={{ background: "#000" }}>
			{/* Sección 1 */}
			<Box
				id='seccion1'
				sx={{
					height: "100vh",
					overflow: "hidden",
					position: "relative",
					zIndex: 1,
				}}
			>
				<AutoPlayLocalVideoCentro videoSrc={"/videos/video.mp4"} />

				{/* Contenido con texto */}
				<Box sx={{ position: "absolute", bottom: 50, left: 80, color: "#fff", zIndex: 2 }}>
					<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants1}>
						<Typography>BIENVENIDO A TU COMUNIDAD</Typography>
					</motion.div>
					<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
						<Typography variant='h2'>Sí y Amén</Typography>
					</motion.div>
				</Box>
			</Box>
			{/* Sección 2 */}
			<Box
				sx={{
					height: "100vh",
					overflow: "hidden",
					position: "relative",
					zIndex: 1,
					background: "white",
				}}
			>
				<Seccion2 />
				{/* Sección 3 */}
				<Seccion3 />
			</Box>
			{/* Sección 4 */}
			<Box
				sx={{
					overflow: "hidden",
					position: "relative",
					background: "white",
					zIndex: 1,
				}}
			>
				<Seccion4 />{" "}
			</Box>

			{/* ESPACIO PARA VER FOOTER */}
			<Box sx={{ height: 550 }}></Box>
			{/* Footer */}
			<Box
				sx={{
					position: "fixed",
					bottom: 0,
					left: 0,
					zIndex: 0,
					width: "100%",
				}}
			>
				<Footer />
				{/* <img src='/images/dar/dar.jpg' height={"auto"} width={"100%"} alt='Animazing Logo' /> */}
			</Box>
		</Box>
	);
};

export default Home;
