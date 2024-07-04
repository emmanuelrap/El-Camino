import { Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Mujeres = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.05, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.05, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const textVariants = {
		hidden: { opacity: 0, y: 50 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaIzquierda = {
		hidden: { opacity: 0, x: -50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};
	return (
		<Box sx={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", overflow: "hidden", position: "relative", background: "white", zIndex: 1 }}>
			<img
				src='https://statics-cuidateplus.marca.com/cms/styles/natural/azblob/2024-03/mujer-enfermedades.jpg.webp?itok=QM_sLbZk'
				style={{ width: "100%", height: "100vh", transform: "scaleX(-1)" }}
			/>
			<Box
				sx={{
					width: "100%",
					height: "100vh",
					//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ZNV42QVRSFomO9_c4pe9ZOTuz86m9B85lA&s')`,
					backgroundColor: "#5555a5",
					backgroundSize: "cover",
					backgroundPosition: "left",
					display: "flex",
					alignItems: "center",
					clipPath: "polygon(30% 100%, 100% 0, 100% 100%, 0 100%)",
					mt: "-101vh",
					zIndex: 1,
				}}
			>
				<Grid container sx={{ mt: 25, ml: -2 }}>
					<Grid xs={8}></Grid>
					<Grid xs={4}>
						<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
							<Typography variant='h4' sx={{ textAlign: "center", color: "white", fontWeight: "bold", ml: 8 }}>
								¿Por qué para
							</Typography>
							<Typography variant='h4' sx={{ textAlign: "center", color: "white", fontWeight: "bold", ml: 8 }}>
								Jesus las mujeres son <span style={{ color: "yellow" }}>importantes</span>?
							</Typography>
						</motion.div>
					</Grid>
					<Grid xs={6}></Grid>
					<Grid xs={6} sx={{ mt: 8 }}>
						<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
							<Typography variant='h6' sx={{ textAlign: "center", color: "white", fontWeight: "bold", ml: 8 }}>
								Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
								texto texto
							</Typography>
						</motion.div>
					</Grid>
				</Grid>
			</Box>

			<Box
				sx={{
					width: "100%",

					//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ZNV42QVRSFomO9_c4pe9ZOTuz86m9B85lA&s')`,
					backgroundColor: "#55aaa5",
					backgroundSize: "cover",
					backgroundPosition: "left",
					pb: 10,
					mt: -2,
					zIndex: 1,
				}}
			>
				<Grid container>
					<Grid xs={12}>
						<Typography variant='h3' sx={{ textAlign: "center", pt: 10 }}>
							SEDES
						</Typography>
					</Grid>
					<Grid xs={1}></Grid>
					<Grid xs={4.5}>
						<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
							<Box sx={{ mt: 4, backgroundColor: "#7777c7", p: 15, textAlign: "center", color: "white", fontWeight: "bold" }}>
								<Typography variant='h6'>Sede 1</Typography>
							</Box>
						</motion.div>
					</Grid>
					<Grid xs={1}></Grid>
					<Grid xs={4.5}>
						<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
							<Box sx={{ mt: 4, backgroundColor: "#7777c7", p: 15, textAlign: "center", color: "white", fontWeight: "bold" }}>
								<Typography variant='h6'>Sede 1</Typography>
							</Box>
						</motion.div>
					</Grid>
					<Grid xs={1}></Grid> <Grid xs={1}></Grid>
					<Grid xs={4.5}>
						<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
							<Box sx={{ mt: 8, backgroundColor: "#7777c7", p: 15, textAlign: "center", color: "white", fontWeight: "bold" }}>
								<Typography variant='h6'>Sede 1</Typography>
							</Box>
						</motion.div>
					</Grid>
					<Grid xs={1}></Grid>
					<Grid xs={4.5}>
						<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
							<Box sx={{ mt: 8, backgroundColor: "#7777c7", p: 15, textAlign: "center", color: "white", fontWeight: "bold" }}>
								<Typography variant='h6'>Sede 1</Typography>
							</Box>
						</motion.div>
					</Grid>
					<Grid xs={1}></Grid>
				</Grid>
			</Box>
		</Box>
	);
};

export default Mujeres;
