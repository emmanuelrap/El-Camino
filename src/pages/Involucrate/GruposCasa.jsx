import { Box, Stack, Typography, Paper, Grid } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Encabezado from "./components/EncabezadoGruposCasa";
import { scrollToTop } from "../../utils/screen";

const GruposCasa = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.1,
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.1,
	});
	const [ref3, inView3] = useInView({
		triggerOnce: false,
		threshold: 0.1,
	});

	const textVariants = {
		hidden: { opacity: 0, y: 40 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	const textVariants2 = {
		hidden: { opacity: 0, y: 80 },
		visible: { opacity: 1, y: 0, transition: { duration: 2 } },
	};

	useEffect(() => {
		scrollToTop();
	}, []);

	return (
		<Box
			sx={{
				overflow: "hidden",
				position: "relative",
				background: "white",
				zIndex: 1,
				color: "#555",
			}}
		>
			<Encabezado />
			<Box sx={{ maxWidth: 1100, m: "auto", mt: 5 }}>
				<Stack spacing={10}>
					{/* Seccion 1 */}
					<Box
						sx={{
							width: "100%",
							height: "100vh",
							background: "#fff",
							backgroundSize: "cover",
							backgroundPosition: "left",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							color: "#555",
							mt: -2,
							zIndex: 3,
						}}
					>
						<Grid container spacing={2} alignItems='center'>
							<Grid item xs={1} />
							<Grid item xs={4}>
								<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
									<Typography variant='h4' align='center' textAlign={"center"}>
										<strong> ¿QUÉ SON?</strong>
									</Typography>
									<br />
								</motion.div>
								<motion.div ref={ref1} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
									<Typography variant='body1' align='center' textAlign={"justify"}>
										Es grupo pequeño integrado por personas, que se reúnen mínimo una vez a la semana, para aprender de la palabra y ser discipulados.
									</Typography>
								</motion.div>
							</Grid>
							<Grid item xs={1} sx={{ borderRight: 2, borderColor: "#333", height: 250 }} />
							<Grid item xs={1} />
							<Grid item xs={4}>
								<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
									<Typography variant='h4' align='center' textAlign={"center"}>
										<strong>OBJETIVO</strong>
									</Typography>{" "}
								</motion.div>
								<br />
								<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
									<Typography variant='body1' align='center' textAlign={"justify"}>
										Desarrollar un crecimiento integral (alma, cuerpo y espíritu), y formen convicciones reales de quien es Dios.
									</Typography>
								</motion.div>
							</Grid>
							<Grid item xs={3} />
							<Grid item xs={6} sx={{ mt: 5 }}>
								<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
									<Typography variant='h4' align='center' textAlign={"center"}>
										<strong>SEDES</strong>
									</Typography>{" "}
									<br />
								</motion.div>
								<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants2}>
									<Typography variant='body1' align='center' textAlign={"justify"}>
										Tenemos un gran número de grupos en Casa, en diferentes puntos de la CDMX; de familias, mujeres y jóvenes. ¡Seguro hay uno para ti!
									</Typography>
								</motion.div>
							</Grid>
						</Grid>
					</Box>

					{/* MAPA */}
					<Box sx={{ width: "100%", height: 600, pb: 8 }}>
						<iframe src='https://www.google.com/maps/d/embed?mid=1LuIppjjcTyJJyeX1YT0qC3zgrjzSyBuU' width='100%' height='100%' allowFullScreen='' loading='lazy'></iframe>
					</Box>
				</Stack>
			</Box>
		</Box>
	);
};

export default GruposCasa;
