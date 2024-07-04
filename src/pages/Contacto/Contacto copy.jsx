import { Avatar, Box, Button, Grid, Stack, TextField, Typography } from "@mui/material";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Contacto = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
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
			<Box
				sx={{
					position: "absolute",
					width: "100%",
					height: "100%",
					backgroundColor: "#555",
					backgroundSize: "cover",
					backgroundPosition: "right",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					zIndex: 1,
				}}
			>
				<Grid container sx={{ height: "100vh", mt: "46%" }}>
					<Grid xs={0.5} />
					<Grid container xs={10}>
						<Box>
							<Typography variant='h3' sx={{ textAlign: "left", color: "white", fontWeight: "bold" }}>
								Queremos Conocerte
							</Typography>
							<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h6' sx={{ mt: 2, color: "white", fontWeight: "bold", textAlign: "left" }}>
									Texto texto texto texto texto texto texto texto texto texto texto texto
								</Typography>
								<Typography variant='h6' sx={{ mt: 0, color: "white", fontWeight: "bold", textAlign: "left" }}>
									Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
								</Typography>
								<Typography variant='h6' sx={{ mt: 0, color: "white", fontWeight: "bold", textAlign: "left" }}>
									Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
								</Typography>
							</motion.div>
						</Box>
					</Grid>
				</Grid>
			</Box>

			{/* Imagen de adelante con clip-path */}
			<img
				src='/images/contactanos/contactanos.jpg'
				alt='Foreground'
				style={{
					position: "absolute",
					width: "100%",
					height: "100%",
					objectFit: "cover",
					clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 70%)", // Ajusta los valores para el recorte
					zIndex: 2, // Asegura que esté encima del Box de fondo
				}}
			/>

			<Box
				sx={{
					width: "100%",
					height: "60vh",
					//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9wQPPUq1RzLJvGtOmGAvtamfKWgyjS1awaQ&s')`,
					backgroundColor: "#555",
					backgroundSize: "cover",
					backgroundPosition: "right",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					mt: "-30%",
					pb: 2,
					clipPath: "polygon(0 0, 100% 100%, 100% 100%, 0 100%)",
				}}
			>
				<Grid container sx={{ height: "100vh", mt: "46%" }}>
					<Grid xs={0.5} />
					<Grid container xs={10}>
						<Box>
							<Typography variant='h3' sx={{ textAlign: "left", color: "white", fontWeight: "bold" }}>
								Queremos Conocerte
							</Typography>
							<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h6' sx={{ mt: 2, color: "white", fontWeight: "bold", textAlign: "left" }}>
									Texto texto texto texto texto texto texto texto texto texto texto texto
								</Typography>
								<Typography variant='h6' sx={{ mt: 0, color: "white", fontWeight: "bold", textAlign: "left" }}>
									Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
								</Typography>
								<Typography variant='h6' sx={{ mt: 0, color: "white", fontWeight: "bold", textAlign: "left" }}>
									Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
								</Typography>
							</motion.div>
						</Box>
					</Grid>
				</Grid>
			</Box>

			{/* FORMULARIO */}
			<Grid container sx={{ backgroundColor: "#5555a5", py: 8 }}>
				<Grid item xs={1} />
				<Grid container item xs={10} alignItems='center' justifyContent='center'>
					<Box sx={{ width: "100%" }}>
						<Typography variant='h3' sx={{ textAlign: "center", color: "white", fontWeight: "bold" }}>
							CONTÁCTANOS
						</Typography>
						<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
							<Stack direction={"row"} sx={{ mt: 5, backgroundColor: "#7777c7", p: 5, borderRadius: 2 }}>
								<Stack direction={"column"} sx={{ width: "40%", mr: "5%", my: "auto" }}>
									<TextField fullWidth label='Nombre' variant='outlined' sx={{ mb: 3, backgroundColor: "white", borderRadius: 1 }} />

									<TextField fullWidth label='Correo Electrónico' variant='outlined' sx={{ mb: 3, backgroundColor: "white", borderRadius: 1 }} />

									<TextField fullWidth label='Mensaje' variant='outlined' multiline rows={4} sx={{ mb: 3, backgroundColor: "white", borderRadius: 1 }} />

									<Button variant='contained' color='primary' fullWidth sx={{ fontWeight: "bold" }}>
										Enviar
									</Button>
								</Stack>
								<Stack direction={"column"} sx={{ width: "50%", m: "auto" }}>
									<img src='/images/contactanos/soporte.png' style={{ borderRadius: "16px" }} />
								</Stack>
							</Stack>
						</motion.div>
					</Box>
				</Grid>
			</Grid>
		</Box>
	);
};

export default Contacto;
