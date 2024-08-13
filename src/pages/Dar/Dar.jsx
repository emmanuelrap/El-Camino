import { Avatar, Box, Button, Checkbox, Divider, FormControl, FormControlLabel, Grid, InputAdornment, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Typewriter } from "react-simple-typewriter";
import usePersonalization from "../../hooks/usePersonalization";
import { useAppContext } from "../../context/AppProvider";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LockIcon from "@mui/icons-material/Lock";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { postDonation, postPurchase, postSessionStripe, postSessionStripeDonation } from "../../api/posts";
import { toast } from "react-toastify";

const Dar = () => {
	const { handleLoadPage, setIsLoadingApp } = useAppContext();
	const { personalizacion, setReload } = usePersonalization("DAR");

	const [value, setValue] = useState(200);
	const [otro, setOtro] = useState("");
	const [tipoDonacion, setTipoDonacion] = useState("Donacion");
	const textFieldRef = useRef(null);
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});

	const handleChangeDonation = (event) => {
		setTipoDonacion(event.target.value);
	};

	const textVariants1 = {
		hidden: { opacity: 0, y: 10 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	useEffect(() => {
		handleLoadPage();
	}, []);

	const handleChange = (event) => {
		const inputValue = event.target.value;
		// Expresión regular para permitir solo números
		const regex = /^[0-9]*$/;
		if (regex.test(inputValue)) {
			setValue(inputValue);
		}
	};

	const handleButtonClick = (amount) => {
		setValue(amount);
	};

	const handleScroll = () => {
		window.scrollTo({
			top: window.innerHeight, // Desplazar a 100vh desde la parte superior
			behavior: "smooth", // Hacer el scroll de manera suave
		});

		// Enfocar el TextField después del scroll
		setTimeout(() => {
			if (textFieldRef.current) {
				textFieldRef.current.focus();
			}
		}, 500); // Ajusta el tiempo si es necesario
	};

	const handleContinuar = async () => {
		if (value < 10) {
			toast.info("La cantidad mínima de donación es de $10.00");
			return;
		}
		console.log("handleContinuar");
		let values = {
			methodPurchase: "Tarjeta",
			isDonation: true,
			totalPrice: value,
			info_donacion: {
				cantidad: value,
				tipo: tipoDonacion,
				recurrente: false,
			},
		};
		try {
			const resp = await postDonation(values);
			const donation = resp.data.data;
			if (resp.data.success) {
				const idBody = { id: donation._id };
				console.log("idBody", idBody);
				const session = await postSessionStripeDonation(idBody);
				if (session.data.url) {
					window.open(session.data.url, "_blank");
					setIsLoadingApp(false);
				}
				setIsLoadingApp(false);
			} else {
				toast.error("Hay un problema con el proceso de donation, intente más tarde");
				setIsLoadingApp(false);
			}
		} catch (error) {
			console.error("Error al crear la donation:", error);
			toast.error("Error al crear la donation, intente más tarde");
			setIsLoadingApp(false);
		}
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
			<Grid container sx={{ textAlign: "center", background: "#fafaf6 ", pb: 10, pt: 5 }}>
				<Grid xs={6} sx={{ mx: "auto", mt: 5, pl: 8 }}>
					<Paper elevation={0} sx={{ p: 3 }}>
						<Paper sx={{ p: 3 }}>
							<Box>
								<Typography variant='h5'>Tus donaciones nos ayudan a seguir </Typography>
							</Box>
							<Divider sx={{ my: 3 }} />
							<Stack direction={"column"}>
								<Typography>Selecciona primero el monto de tu ofrenda o diezmo, en la siguiente sección podrás elegir en qué deseas que se utilice.</Typography>
								<TextField
									inputRef={textFieldRef}
									label='Cantidad a donar'
									id='outlined-start-adornment'
									fullWidth
									type='text' // Se usa "text" para aplicar el filtro
									value={value}
									onChange={handleChange}
									sx={{
										mt: 5,
										mb: 3,
										"& input": {
											fontSize: "3rem", // Tamaño de fuente grande
										},
									}}
									InputProps={{
										startAdornment: <InputAdornment position='start'>MXM &nbsp;&nbsp;&nbsp;$</InputAdornment>,
									}}
								/>
								<FormControl fullWidth>
									<InputLabel id='tipo-donacion-label'>Tipo de Donación (¿En que te gustaría que se usara?)</InputLabel>
									<Select
										labelId='tipo-donacion-label'
										id='tipo-donacion'
										value={tipoDonacion}
										onChange={handleChangeDonation}
										label='Tipo de Donación (¿En que te gustaría que se usara?)'
										sx={{ textAlign: "left" }}
									>
										<MenuItem value='Diezmo'>Diezmo</MenuItem>
										<MenuItem value='Primicias'>Primicias</MenuItem>
										<MenuItem value='Ofrenda'>Ofrenda</MenuItem>
										<MenuItem value='Donacion'>Donación</MenuItem>
										<MenuItem value='Otros'>Otros</MenuItem>
									</Select>
								</FormControl>
								{tipoDonacion == "Otros" && (
									<TextField
										multiline
										rows={3}
										label='Quiero que mi donación sea para...'
										fullWidth
										type='text' // Se usa "text" para aplicar el filtro
										value={otro}
										onChange={(e) => {
											setOtro(e.target.value);
										}}
										sx={{ mt: 3 }}
									/>
								)}

								<Grid container sx={{ mt: 5 }}>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' sx={{ py: 1, fontSize: "1.2rem", background: "#E2b753" }} onClick={() => handleButtonClick("50")}>
											<AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
											<strong>50</strong>
										</Button>
									</Grid>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' sx={{ py: 1, fontSize: "1.2rem", background: "#E2b753" }} onClick={() => handleButtonClick("200")}>
											<AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
											<strong>200</strong>
										</Button>
									</Grid>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' sx={{ py: 1, fontSize: "1.2rem", background: "#E2b753" }} onClick={() => handleButtonClick("500")}>
											<AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
											<strong>500</strong>
										</Button>
									</Grid>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' sx={{ py: 1, fontSize: "1.2rem", background: "#E2b753" }} onClick={() => handleButtonClick("1000")}>
											<AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
											<strong>1000</strong>
										</Button>
									</Grid>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button fullWidth variant='contained' sx={{ py: 1, fontSize: "1.2rem", background: "#E2b753" }} onClick={() => handleButtonClick("2500")}>
											<AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
											<strong>2500</strong>
										</Button>
									</Grid>
									<Grid xs={4} sx={{ p: 0.5 }}>
										<Button
											fullWidth
											variant='contained'
											color='primary'
											sx={{ py: 1.5, background: "#E2b753" }}
											onClick={() => {
												setValue("");
												textFieldRef.current.focus();
											}}
										>
											<strong>Otra cantidad</strong>
										</Button>
									</Grid>
								</Grid>
								{/* <Box sx={{ my: 2 }}>
									<FormControlLabel
										control={
											<Checkbox
												checked={isRecurrentPay}
												onChange={(e) => setIsRecurrentPay(e.target.checked)}
												color='primary' // Puedes cambiar el color si lo deseas
											/>
										}
										label='Donar mensualmente'
									/>

									{isRecurrentPay && (
										<Typography variant='body2' sx={{ mb: 2 }}>
											La cantidad seleccionada se pagará mensualmente
										</Typography>
									)}
								</Box> */}
								<Button variant='contained' sx={{ py: 2, mb: 4, width: "70%", mx: "auto", mt: 5 }} onClick={handleContinuar}>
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
				<Grid xs={6} sx={{ pt: 15, px: 5 }}>
					<Avatar src='https://lacorriente.com/wp-content/uploads/2021/11/misioneros.jpg' sx={{ borderRadius: 5, width: 400, height: 300, mx: "auto" }} />
					<Avatar src='https://soledaddurazo.com/storage/2022/01/istock-1126440349.jpg' sx={{ borderRadius: 5, width: 300, height: 300, mt: -8 }} />
					<Avatar src='https://omp.es/wp-content/uploads/2022/09/misioneros01-1024x480.jpg' sx={{ borderRadius: 5, width: 300, height: 200, mx: "auto", mt: -8 }} />
				</Grid>
			</Grid>
			<Grid container>
				<Grid xs={12} sx={{ py: 10 }}>
					<Stack direction={"column"} sx={{ textAlign: "center" }}>
						<Typography variant='body1' sx={{ fontSize: "2.5rem", m: "auto", py: 1 }}>
							Transferencia bancaria desde México
						</Typography>
						<Typography variant='body2' sx={{ fontSize: "1.2rem", m: "auto" }}>
							También puedes realizar tus donativos por medio de depósito bancario o transferencia.
						</Typography>
					</Stack>
				</Grid>
				<Grid xs={4} sx={{ background: "#000", borderRight: 1, borderColor: "#ccc" }}>
					<Stack direction={"column"} sx={{ textAlign: "center" }}>
						<Typography variant='h4' sx={{ py: 3, color: "#EEE" }}>
							BENEFICIARIO
						</Typography>
						<Typography sx={{ color: "#EEE", fontSize: "1.2rem" }}>IGLESIA EL CAMINO</Typography>
						<Typography sx={{ color: "#bbb", maxWidth: "80%", mx: "auto", mt: 4 }}>Campaña del Ébano #1817</Typography>
						<Typography sx={{ color: "#bbb", maxWidth: "80%", mx: "auto", mt: 0 }}>+569 4687 1854</Typography>
						<Typography sx={{ color: "#bbb", maxWidth: "80%", mx: "auto", mt: 0 }}>ielcamino.oficial@gmail.com</Typography>
					</Stack>
				</Grid>
				<Grid xs={4} sx={{ background: "#E2b753", borderRight: 1, borderColor: "#ccc" }}>
					<Stack direction={"column"} sx={{ textAlign: "center" }}>
						<Typography variant='h4' sx={{ py: 3 }}>
							CUENTA / CLABE
						</Typography>
						<Typography sx={{ fontWeight: "bold" }}>N° de Cuenta: 0123 4567 8901</Typography>
						<Typography sx={{ my: 1, fontWeight: "bold" }}>N° de Tarjeta: 4027 6657 4018 7696</Typography>
						<Typography sx={{ fontWeight: "bold", mb: 1 }}>N° Clabe: 1271 8001 3044 876064</Typography>
						{/* <Typography sx={{ mt: 1, fontSize: "1.3rem", fontWeight: "bold", color: "#17a54d" }}>Banco Azteca</Typography> */}
						<Avatar src='/icons/banco-azteca.png' sx={{ borderRadius: 0, width: 160, height: 80, m: "auto" }} />
					</Stack>
				</Grid>
				<Grid xs={4} sx={{ background: "#000" }}>
					<Stack direction={"column"}>
						<Typography variant='h4' sx={{ py: 3, textAlign: "center", color: "#EEE" }}>
							REALIZAR DONACIÓN
						</Typography>
						<Typography sx={{ maxWidth: "80%", m: "auto", textAlign: "center", color: "#EEE" }}>
							Realiza tu donativo ahora mismo mediante el formulario anterior de una manera fácil y rápida.
						</Typography>
						<Button variant='contained' sx={{ borderRadius: 10, width: 200, m: "auto", my: 5, py: 1 }} onClick={handleScroll}>
							Donar ahora
						</Button>
					</Stack>
				</Grid>
			</Grid>

			{/* GRACIAS x TU generosidad */}
			<Stack direction={"row"} sx={{ background: "#fff  ", alignItems: "center", justifyContent: "center", height: "80vh" }}>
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
