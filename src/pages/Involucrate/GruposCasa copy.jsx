import { Avatar, Box, Button, Grid, Stack, Typography } from "@mui/material";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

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

	return (
		<Box>
			<Box sx={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)", overflow: "hidden", position: "relative", background: "white", zIndex: 1 }}>
				<img
					src='https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fgrupos%2Fgrupos_casa_3.png?alt=media&token=796bf928-1af1-45f7-990f-e2f263e00343'
					style={{ width: "100%", height: "100vh" }}
				/>
				<Box
					position='absolute'
					top='0'
					left='0'
					width='100%'
					height='150%'
					sx={{
						background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0))",
						zIndex: 1,
					}}
				/>

				<Box
					sx={{
						position: "absolute",
						top: "50vh",
						left: "50%",
						transform: "translate(-50%, -50%)",
						color: "#fff",
						zIndex: 2,
					}}
				></Box>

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
									<strong>¿POR QUÉ?</strong>
								</Typography>{" "}
							</motion.div>
							<br />
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
								<Typography variant='body1' align='center' textAlign={"justify"}>
									Desarrollar un crecimiento integral (alma, espíritu, física), y a su vez edtas personas transformadas, impacten a otros con su testimonio.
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
				<Box
					sx={{
						width: "100%",
						height: "100vh",
						position: "relative",
					}}
				>
					<Button variant='contained' onClick={() => console.log("HOLAAA")}>
						{" "}
						HOLAAA
					</Button>
					<iframe
						src='https://www.google.com/maps/d/embed?mid=1LuIppjjcTyJJyeX1YT0qC3zgrjzSyBuU'
						width='100%'
						height='100%'
						style={{ border: 0, zIndex: 99 }}
						allowFullScreen=''
						loading='lazy'
					></iframe>
				</Box>
			</Box>
		</Box>
	);
};

export default GruposCasa;
