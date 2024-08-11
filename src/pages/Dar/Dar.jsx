import { Avatar, Box, Button, Divider, Grid, InputAdornment, Paper, Stack, TextField, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Typewriter } from "react-simple-typewriter";
import usePersonalization from "../../hooks/usePersonalization";
import { useAppContext } from "../../context/AppProvider";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LockIcon from "@mui/icons-material/Lock";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const Dar = () => {
	const { handleLoadPage } = useAppContext();
	const { personalizacion, setReload } = usePersonalization("DAR");

	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});

	const textVariants1 = {
		hidden: { opacity: 0, y: 10 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	useEffect(() => {
		handleLoadPage();
	}, []);

	// Obtener la fecha actual
	const now = new Date();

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
					overflow: "hidden",
					"&::before": {
						content: '""',
						position: "absolute",
						top: 0,
						left: 0,
						width: "100%",
						height: "100%",
						backgroundImage: `url(${personalizacion?.imagen1})`,
						backgroundSize: "cover",
						backgroundPosition: "center",
						backgroundRepeat: "no-repeat",
						transform: "scaleX(-1)", // Invertir horizontalmente
						zIndex: -1, // Asegura que el pseudo-elemento esté detrás del contenido del Box
					},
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
						backgroundColor: "rgba(0, 0, 0, 0.1)", // Ajusta la opacidad según sea necesario
						zIndex: 1,
					}}
				></Box>
				<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center", height: "100%", width: "100%", position: "relative", zIndex: 2, mt: 0 }}>
					<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants1}>
						<Typography variant='h1' sx={{ fontWeight: "bold", mb: -2, color: "#FFF ", mt: "-30vh" }}>
							#
							<Typewriter words={[personalizacion?.texto1]} loop={Infinity} cursor cursorStyle='_' typeSpeed={400} deleteSpeed={200} delaySpeed={3000} />
						</Typography>
						<Typography variant='h6' sx={{ fontSize: 22, textAlign: "justify", borderColor: "#1976d2", color: "#bbb", mt: 1 }}>
							{personalizacion?.texto2}
						</Typography>{" "}
					</motion.div>
				</Stack>
			</Box>
			<Grid container sx={{ textAlign: "center", background: "#fafaf6 ", pb: 5 }}>
				<Grid xs={6} sx={{ mx: "auto", mt: 5, pl: 8 }}>
					<Paper elevation={0} sx={{ p: 3 }}>
						<Paper sx={{ p: 3 }}>
							<Box>
								<Typography variant='h5'>Tus donaciones nos ayudan a seguir </Typography>
							</Box>
							<Divider sx={{ my: 3 }} />
							<Stack direction={"column"}>
								<Typography>Selecciona primero el monto de tu ofrenda o diezmo, en la siguiente sección podrás elegir en qué deseas que se utilice y la forma de dar online.</Typography>
								<TextField
									label='Cantidad a donar'
									id='outlined-start-adornment'
									fullWidth
									sx={{ my: 5 }}
									InputProps={{
										startAdornment: <InputAdornment position='start'>MXM &nbsp;&nbsp;&nbsp;$</InputAdornment>,
									}}
								/>
								<Grid container>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' sx={{ py: 1, fontSize: "1.2rem", background: "#E2b753" }}>
											<AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
											<strong>50</strong>
										</Button>
									</Grid>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' sx={{ py: 1, fontSize: "1.2rem", background: "#E2b753" }}>
											<AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
											<strong>200</strong>
										</Button>
									</Grid>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' sx={{ py: 1, fontSize: "1.2rem", background: "#E2b753" }}>
											<AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
											<strong>500</strong>
										</Button>
									</Grid>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' sx={{ py: 1, fontSize: "1.2rem", background: "#E2b753" }}>
											<AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
											<strong>1000</strong>
										</Button>
									</Grid>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' sx={{ py: 1, fontSize: "1.2rem", background: "#E2b753" }}>
											<AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
											<strong>2500</strong>
										</Button>
									</Grid>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' color='primary' sx={{ py: 1.5, background: "#E2b753" }}>
											<strong>Otra cantidad</strong>
										</Button>
									</Grid>
								</Grid>

								<Button variant='contained' sx={{ py: 2, my: 5, width: "70%", mx: "auto" }}>
									Continuar <ArrowForwardIosIcon sx={{ fontSize: "1rem", ml: 1 }} />
								</Button>

								<Divider />
								<Typography variant='body2' sx={{ mx: "auto", mt: 2 }}>
									<LockIcon sx={{ fontSize: "1rem", mb: -0.3, mr: 0.5 }} />
									Donación segura
								</Typography>
							</Stack>
						</Paper>
					</Paper>
				</Grid>
				<Grid xs={6} sx={{ pt: 5, px: 5 }}>
					<Avatar src='https://lacorriente.com/wp-content/uploads/2021/11/misioneros.jpg' sx={{ borderRadius: 5, width: 400, height: 300, mx: "auto" }} />
					<Avatar src='https://soledaddurazo.com/storage/2022/01/istock-1126440349.jpg' sx={{ borderRadius: 5, width: 300, height: 300, mt: -12 }} />
					<Avatar src='https://omp.es/wp-content/uploads/2022/09/misioneros01-1024x480.jpg' sx={{ borderRadius: 5, width: 300, height: 200, mx: "auto", mt: -12 }} />
				</Grid>
			</Grid>
			{/* GRACIAS x TU generosidad */}
			<Stack direction={"row"} sx={{ color: "white", alignItems: "center", justifyContent: "center", height: "80vh", backgroundColor: "#fff" }}>
				<Typography variant='h2' sx={{ maxWidth: 500, textAlign: "center", color: "#888" }}>
					<strong>
						<span style={{ color: "#555" }}> {personalizacion?.texto3}</span>
					</strong>{" "}
					{personalizacion?.texto4}
				</Typography>
				<Avatar src='/images/gracias/gracias-mano.png' sx={{ width: 200, height: "AUTO", borderRadius: 0, ml: 5 }} />
			</Stack>
		</Box>
	);
};

export default Dar;
