import { Avatar, Box, Button, Grid, Stack, TextField, Typography } from "@mui/material";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Contacto = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.3, // qué porcentaje del elemento debe estar en pantalla para aplicar su visualización
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.3, // qué porcentaje del elemento debe estar en pantalla para aplicar su visualización
	});

	const textVariants = {
		hidden: { opacity: 0, y: 50 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	return (
		<Box sx={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.1)", overflow: "hidden", position: "relative", background: "white", zIndex: 1 }}>
			{/* Imagen de fondo */}
			<Stack
				direction={"row"}
				sx={{
					position: "absolute",
					width: "100%",
					height: "150vh",
					backgroundColor: "#fff",

					zIndex: 1,
				}}
			></Stack>

			{/* Imagen delantera con clip-path */}
			<img
				src='https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fcontacto%2Fprimera_vez.png?alt=media&token=48318ff5-0753-40ad-a502-1eb7d3e9eb73'
				alt='Foreground'
				style={{
					position: "absolute",
					width: "100%",
					height: "110vh",
					objectFit: "cover",
					//clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 75%)", // Ajusta los valores para el recorte
					zIndex: 2, // Asegura que esté encima del Box de fondo
					clipPath: "polygon(0 0, 100% 0, 100% 82%, 0 100%)",
				}}
			/>

			{/* FORMULARIO */}
			<Box sx={{ position: "relative", zIndex: 3, mt: "110vh" }}>
				<Grid container sx={{ backgroundColor: "#fff" }}>
					<Grid item xs={1} />
					<Grid container item xs={10} alignItems='center' justifyContent='center' sx={{ py: 10 }}>
						<Box sx={{ width: "100%" }}>
							<Typography variant='h3' sx={{ textAlign: "center", color: "#333", fontWeight: "bold" }}>
								CONTÁCTANOS
							</Typography>
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
								<Stack direction={"row"} sx={{ mt: 5, backgroundColor: "#fff", p: 5, borderRadius: 2 }}>
									<Stack direction={"column"} sx={{ width: "50%", my: "auto", p: 3, border: 1, borderColor: "#CCC", borderRadius: 2 }}>
										<TextField fullWidth label='Nombre' variant='outlined' sx={{ mb: 3, backgroundColor: "white", borderRadius: 1 }} />
										<TextField fullWidth label='Correo Electrónico' variant='outlined' sx={{ mb: 3, backgroundColor: "white", borderRadius: 1 }} />
										<TextField fullWidth label='Mensaje' variant='outlined' multiline rows={4} sx={{ mb: 3, backgroundColor: "white", borderRadius: 1 }} />
										<Button variant='contained' fullWidth sx={{ fontWeight: "bold", py: 2, background: "#002e82" }}>
											Enviar
										</Button>
									</Stack>
									<Stack direction={"column"} sx={{ width: "50%", m: "auto", pl: 2.5, color: "#333" }}>
										<Typography variant='h2' sx={{ textAlign: "center", mb: 2 }}>
											Titulo
										</Typography>
										<Typography variant='h5' sx={{ maxWidth: "70%", m: "auto", textAlign: "left" }}>
											{" "}
											La Iglesia transmite a cada creyente la fe común y la articula en cada uno de ellos a modo personal y comunitario.
										</Typography>
									</Stack>
								</Stack>
							</motion.div>
						</Box>
					</Grid>
				</Grid>
			</Box>
		</Box>
	);
};

export default Contacto;
