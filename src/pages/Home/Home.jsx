import React, { useState } from "react";
import AutoPlayLocalVideoCentro from "../../components/containers/AutoPlayLocalVideoCentro";
import { Box, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Seccion2 from "./secciones/Seccion2";
import Seccion3 from "./secciones/Seccion3";
import Seccion4 from "./secciones/Seccion4";
import Footer from "../../components/molecules/Footer";
import ContenedorGiratorio from "../../components/containers/ContenedorGiratorio";

const Home = () => {
	const [ref1, inView1] = useInView({ threshold: 0.3 });
	const [ref2, inView2] = useInView({ threshold: 0.3 });
	const [ref3, inView3] = useInView({ threshold: 0.3 });
	const [ref4, inView4] = useInView({ threshold: 0.3 });
	const [ref5, inView5] = useInView({ threshold: 0.3 });

	const textVariants1 = {
		hidden: { opacity: 0, y: 10 },
		visible: { opacity: 1, y: 0, transition: { duration: 0 } },
	};

	const textVariants2 = {
		hidden: { opacity: 0, y: 50 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	const textVariants3 = {
		hidden: { opacity: 0, y: 100 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	return (
		<Box sx={{ background: "#000" }}>
			{/* Sección VIDEO */}
			{/* <Box
				sx={{
					height: "100vh",
					position: "relative",
					zIndex: 1,
				}}
			>
				<AutoPlayLocalVideoCentro videoSrc={"/videos/video.mp4"} />

			
				<Box sx={{ position: "absolute", bottom: 50, left: 80, color: "#fff", zIndex: 2 }}>
					<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
						<Typography variant='h2'>Bienvenido a Casa</Typography>
					</motion.div>
				</Box>
			</Box> */}
			<Box
				sx={{
					height: "100vh",
					position: "relative",
					zIndex: 1,
				}}
			>
				<Box
					sx={{
						position: "relative",
						alignItems: "center",
						height: "100vh",
						px: { xs: 2, md: 5 },
						backgroundImage:
							"url('https://static.vecteezy.com/system/resources/previews/017/396/220/non_2x/fashion-style-template-with-abstract-shapes-in-pastel-and-plant-colors-neutral-background-with-minimalistic-theme-vector.jpg')", // Reemplaza esta URL con la de tu imagen
						backgroundSize: "cover",
						backgroundPosition: "center",
						backgroundRepeat: "no-repeat",
						overflow: "hidden",
					}}
				>
					<Box
						position='absolute'
						top='0'
						left='0'
						width='100%'
						height='100%'
						sx={{
							background: "rgba(0, 0, 0, 0.2)",
							zIndex: 1,
						}}
					/>

					<Stack direction='column' justifyContent='center' alignItems='center' sx={{ height: "100%", position: "relative", zIndex: 2, mt: "5%" }}>
						<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants1}>
							<Typography
								variant='h3'
								sx={{
									color: "white",
									ml: -20,
									mb: -5,
									textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
									textAlign: "center",
									letterSpacing: -1,
								}}
							>
								Una casa para todos
							</Typography>
						</motion.div>
						<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
							<Typography
								sx={{
									color: "white",
									fontWeight: "bold",
									textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
									fontSize: "10rem",
									textAlign: "center",
									letterSpacing: 3,
									mt: -5,
								}}
							>
								Bienvenidos
							</Typography>
						</motion.div>
					</Stack>
					{/* IMAGEN GIRATORIA */}
					<ContenedorGiratorio
						imageUrl='https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fapp%2Fcirculo_vector_2.png?alt=media&token=c54e6cef-7631-490d-8f41-84d982715bb5'
						top='30%'
						left='-15%'
						width={350}
						height={350}
					/>
				</Box>
			</Box>

			{/* SECCION 1 */}

			<Box
				sx={{
					position: "relative",
					zIndex: 1,
					background: "white",
				}}
			>
				<Box sx={{ maxWidth: 1200, m: "auto", py: 8 }}>
					<Stack direction={"column"} sx={{ mx: "auto", textAlign: "center", maxWidth: 800 }}>
						<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants1}>
							<Typography sx={{ pt: 5, pb: 5 }}>#PORSUESPÍRITU</Typography>
						</motion.div>
						<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={textVariants2}>
							<Typography sx={{ pb: 5 }}>
								Dios quiere bendecirnos más de lo que nosotros queremos ser bendecidos por él. Quiere darnos vidas de auténtica abundancia, y esto se encuentra en una comunión viva, profunda y
								creciente con él. Entonces, la vida cristiana se trata de hallar nuestro propósito, sentido y destino en la dependencia de Dios; no por fuerza o poder humanos
							</Typography>
						</motion.div>
						<motion.div ref={ref5} initial='hidden' animate={inView5 ? "visible" : "hidden"} variants={textVariants3}>
							<Typography sx={{ fontFamily: "Great Vibes", fontSize: "1.6rem", fontWeight: "bold", color: "#333" }}>Ps. Luis y Daris Izquierdo</Typography>
						</motion.div>
					</Stack>
				</Box>
				<Seccion2 />
				<Seccion3 />
				<Seccion4 />
			</Box>
		</Box>
	);
};

export default Home;
