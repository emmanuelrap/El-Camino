import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import portadaGps from "/images/involucrate/jovenes/portada_gps.png";
import seccionTeens from "/images/involucrate/jovenes/teens_web.png";
import seccionGPS from "/images/involucrate/jovenes/PW_GPS_.png";

import logoGps from "/images/involucrate/jovenes/logo_gps.png";

const Jovenes = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.8,
	});
	const [ref3, inView3] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});
	const [ref4, inView4] = useInView({
		triggerOnce: false,
		threshold: 0.8,
	});
	const [ref5, inView5] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});

	const textVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};
	const textVariants2 = {
		hidden: { opacity: 0, y: 30 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	const imageVariants = {
		hidden: { opacity: 1, scale: 0.5, rotate: 0 },
		visible: {
			opacity: 1,
			scale: [0.5, 1.3, 1],
			rotate: [0, 15, -15, 0],
			transition: { duration: 2, ease: "easeInOut" },
		},
	};

	return (
		<Box
			sx={{
				overflow: "hidden",
				position: "relative",
				background: "#000",
				zIndex: 1,
			}}
		>
			<Box
				sx={{
					position: "relative",
					height: "100vh",
					width: "auto",
					px: { xs: 2, md: 5 },
					backgroundImage: `url(${portadaGps})`,
					backgroundSize: "cover",
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
					overflow: "hidden",
					// clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 85%)",
				}}
			>
				<motion.div
					ref={ref5}
					initial='hidden'
					animate={inView5 ? "visible" : "hidden"}
					variants={imageVariants}
					style={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}
				>
					<img src={logoGps} alt='Logo' style={{ width: "40%", height: "41vh", marginTop: "-32px", marginLeft: "-5px" }} />
				</motion.div>
			</Box>
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='10%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0))",
					zIndex: 1,
				}}
			/>
			<Box>
				<Box
					sx={{
						width: "100%",
						height: "100vh",
						mt: 6,
						backgroundImage: `url(${seccionTeens})`,
						backgroundColor: "#346524",
						backgroundSize: "cover",
						backgroundPosition: "left",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 100%)",

						zIndex: 999,
					}}
				>
					<Grid container>
						<Grid item xs={7}></Grid>
						<Grid item xs={4}>
							{/* <motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
								<Typography
									variant='h3'
									sx={{
										textAlign: "center",
										color: "white",
										fontWeight: "bold",
										textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
										fontFamily: "Abyssinica SI",
									}}
								>
									TEEN
								</Typography>
							</motion.div> */}
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
								<Typography
									variant='h5'
									sx={{
										color: "#222",
										fontWeight: "bold",
										textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
										textAlign: "center",
										fontFamily: "Abyssinica SI",
									}}
								>
									Te damos la bienvenida al grupo más cool donde tu adolescencia será guiada por la palabra de Dios.
								</Typography>
							</motion.div>
						</Grid>
					</Grid>
				</Box>
				<Box
					sx={{
						mt: -9,

						width: "100%",
						height: "100vh",
						backgroundColor: "#555",
						backgroundImage: `url(${seccionGPS})`,
						backgroundSize: "cover",
						backgroundPosition: "right",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						clipPath: "polygon(0 20%, 100% 0%, 100% 100%, 0 100%)",
					}}
				>
					<Grid container>
						<Grid item xs={1}></Grid>
						<Grid item xs={4}>
							<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={textVariants2}>
								<Typography
									variant='h5'
									sx={{
										mt: 3,
										color: "#222",
										fontWeight: "bold",
										textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
										textAlign: "center",
										fontFamily: "Abyssinica SI",
									}}
								>
									Pásale al grupo mas divertido y lleno de ambiente, donde encontrarás la guianza y amor del Espíritu Santo.
								</Typography>
							</motion.div>{" "}
						</Grid>
					</Grid>
				</Box>
				<br />
				<br />
			</Box>
		</Box>
	);
};

export default Jovenes;
