import React from "react";
import { Grid, Box, Typography, Paper } from "@mui/material";
import image from "/images/eventos/eventos1.png"; // Asegúrate de ajustar la ruta a tu imagen
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Seccion3 = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.5,
	});

	const textVariants = {
		hidden: { opacity: 0, y: 50 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	const horarios = [
		{ dia: "Domingo", descripcion: "Reunión general", hora: "11:00 a.m." },
		{ dia: "Domingo", descripcion: "Teens", hora: "10:00 a.m." },
		{ dia: "Sábado", descripcion: "Jóvenes", hora: "5:00 p.m." },
	];

	return (
		<Box sx={{ flexGrow: 1, p: 2, maxWidth: "100%", m: "auto", pb: 10, pt: 10 }}>
			<Grid container justifyContent='center' alignItems='center'>
				<Grid item xs={12} md={4}>
					<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
						<Box
							sx={{
								height: "100%",
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								justifyContent: "center",
								textAlign: "center",
								background: "#fff",
								border: 1,
								borderColor: "#DDD",
								borderRadius: 2,
								py: 9.7,
								mr: 6,
								boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
								transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
								"&:hover": {
									transform: "scale(1.05)",
									boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)",
								},
							}}
						>
							<Typography sx={{ mb: 5, fontWeight: "bold", textTransform: "uppercase" }} variant='h4' component='div' gutterBottom>
								Horarios
							</Typography>
							{horarios.map((horario, index) => (
								<Box key={index} sx={{ mb: 2 }}>
									<Typography variant='h6' component='div'>
										{horario.dia}
									</Typography>
									<Typography variant='body1' color='text.secondary'>
										{horario.descripcion}: {horario.hora}
									</Typography>
								</Box>
							))}
						</Box>
					</motion.div>
				</Grid>
				<Grid item xs={12} md={7}>
					<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
						<Paper
							elevation={3}
							sx={{
								textAlign: "center",

								overflow: "hidden",
								position: "relative",
								cursor: "pointer",
								transition: "transform 0.3s ease-in-out",
								"&:hover": { transform: "scale(1.05)" },
							}}
						>
							<motion.img
								src={image}
								alt='Retrato'
								style={{
									width: "100%",
									borderRadius: "6px",
									boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
								}}
							/>
						</Paper>
					</motion.div>
				</Grid>
			</Grid>
		</Box>
	);
};

export default Seccion3;
