import { Avatar, Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Jovenes = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref3, inView3] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const [ref4, inView4] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const [ref5, inView5] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const [ref6, inView6] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const textVariants = {
		hidden: { opacity: 0, y: 50 },
		visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
	};

	const textVariants2 = {
		hidden: { opacity: 0, y: 100 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaIzquierda = {
		hidden: { opacity: 0, x: -50 },
		visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
	};

	const imageVariantsEntradaIzquierda2 = {
		hidden: { opacity: 0, x: -70 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
	};

	const imageVariantsEntradaDerecha2 = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};
	return (
		<Box
			sx={{
				overflow: "hidden",
				position: "relative",
				background: "white",
				zIndex: 1,
			}}
		>
			<Box
				sx={{
					position: "relative",
					alignItems: "center",
					height: "100vh",
					px: { xs: 2, md: 5 },
					backgroundImage: "url('https://www.coldelvalle.edu.mx/wp-content/uploads/2022/05/11.-Cómo-motivar-a-jóvenes-de-secundaria-min-scaled.jpg')", // Reemplaza esta URL con la de tu imagen
					backgroundSize: "cover",
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
					overflow: "hidden",
				}}
			>
				{/* Overlay oscuro */}
				<Box
					sx={{
						position: "absolute",
						top: 0,
						left: 0,
						width: "100%",
						height: "100%",
						backgroundColor: "rgba(0, 0, 0, 0.5)", // Ajusta la opacidad según sea necesario
						zIndex: 1,
					}}
				></Box>
				<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center", height: "100%", width: "100%", position: "relative", zIndex: 2 }}>
					<Box width={"60%"}>
						<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}></motion.div>
					</Box>
				</Stack>
			</Box>
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='12%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0))",
					zIndex: 1,
				}}
			/>
			<Box>
				<Box
					sx={{
						width: "100%",
						height: "100vh",
						//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ZNV42QVRSFomO9_c4pe9ZOTuz86m9B85lA&s')`,
						backgroundColor: "#346524",
						backgroundSize: "cover",
						backgroundPosition: "left",

						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						clipPath: "polygon(0 20%, 100% 0, 100% 100%, 0 100%)",
						zIndex: 999,
					}}
				>
					<Grid container>
						<Grid xs={7}></Grid>
						<Grid xs={4}>
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
								<Typography variant='h3' sx={{ textAlign: "center", color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)" }}>
									TEEN
								</Typography>
							</motion.div>
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha2}>
								<Typography variant='h5' sx={{ mt: 3, color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", textAlign: "center" }}>
									Los jóvenes son los hijos de aquellos que fueron adolescentes entre 1960 y 1970 y que en su tiempo habían hecho la elección de no transmitir siempre aquello que ellos mismos habían
									recibido en su educación.
								</Typography>
							</motion.div>
						</Grid>
					</Grid>
				</Box>
				<Box
					sx={{
						width: "100%",
						height: "80vh",
						//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9wQPPUq1RzLJvGtOmGAvtamfKWgyjS1awaQ&s')`,
						backgroundColor: "#555",
						backgroundSize: "cover",
						backgroundPosition: "right",

						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						mt: -20,
						clipPath: "polygon(0 0, 100% 20%, 100% 100%, 0 100%)",
					}}
				>
					<Grid container>
						<Grid xs={1}></Grid>
						<Grid xs={4}>
							<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
								<Typography variant='h3' sx={{ textAlign: "center", color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)" }}>
									TEEN
								</Typography>
							</motion.div>
							<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda2}>
								<Typography variant='h5' sx={{ mt: 3, color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", textAlign: "center" }}>
									Los jóvenes son los hijos de aquellos que fueron adolescentes entre 1960 y 1970 y que en su tiempo habían hecho la elección de no transmitir siempre aquello que ellos mismos habían
									recibido en su educación.
								</Typography>
							</motion.div>
						</Grid>
					</Grid>
				</Box>
			</Box>
		</Box>
	);
};

export default Jovenes;
