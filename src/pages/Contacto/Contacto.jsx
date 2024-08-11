import { Avatar, Box, Button, Grid, Stack, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import usePersonalization from "../../hooks/usePersonalization";
import { postSendEmail } from "../../api/posts";
import { useAppContext } from "../../context/AppProvider";
import { scrollToTop } from "../../utils/screen";

const Contacto = () => {
	const { personalizacion } = usePersonalization("CONTACTO");
	const { setIsLoadingApp, handleLoadPage } = useAppContext();

	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});

	const [formData, setFormData] = useState({
		name: "",
		email: "",
		text: "",
	});

	const textVariants = {
		hidden: { opacity: 0, y: 50 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSendEmail = async () => {
		const newText = `${formData.name} con el correo electrónico ${formData.email}, mandó un nuevo mensaje en el apartado Contáctanos de la web El Camino: ${formData.text}`;
		const data = {
			subject: "Mensaje de la Web El-Camino", // Puedes cambiar esto si necesitas
			text: newText,
		};

		try {
			await postSendEmail(data);
			alert("Correo enviado exitosamente.");
			setIsLoadingApp(false);
		} catch (error) {
			console.error("Error al enviar el correo:", error);
			setIsLoadingApp(false);
			alert("Error al enviar el correo.");
		}
	};

	useEffect(() => {
		handleLoadPage();
		scrollToTop();
	}, []);

	return (
		<Box sx={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.1)", overflow: "hidden", position: "relative", background: "white", zIndex: 1 }}>
			<Stack
				direction={"row"}
				sx={{
					position: "absolute",
					width: "80%",
					height: "150vh",
					backgroundColor: "#fff",
					zIndex: 1,
				}}
			></Stack>

			<img
				src={personalizacion?.imagen1}
				alt='Foreground'
				style={{
					position: "absolute",
					width: "100%",
					height: "110vh",
					objectFit: "cover",
					zIndex: 2,
					clipPath: "polygon(0 0, 100% 0, 100% 82%, 0 100%)",
				}}
			/>

			<Box sx={{ position: "relative", zIndex: 3, mt: "110vh" }}>
				<Grid container sx={{ backgroundColor: "#fff" }}>
					<Grid item xs={1} />
					<Grid container item xs={10} alignItems='center' justifyContent='center' sx={{ py: 10 }}>
						<Box sx={{ width: "100%" }}>
							<Typography variant='h3' sx={{ textAlign: "center", color: "#333", fontWeight: "bold" }}>
								Queremos ayudarte
							</Typography>
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
								<Stack direction={"row"} sx={{ mt: 5, backgroundColor: "#fff", p: 5, borderRadius: 2 }}>
									<Stack direction={"column"} sx={{ width: "50%", my: "auto", p: 3, border: 1, borderColor: "#CCC", borderRadius: 2 }}>
										<TextField fullWidth label='Nombre' name='name' value={formData.name} onChange={handleChange} variant='outlined' sx={{ mb: 3, backgroundColor: "white", borderRadius: 1 }} />
										<TextField
											fullWidth
											label='Correo Electrónico'
											name='email'
											value={formData.email}
											onChange={handleChange}
											variant='outlined'
											sx={{ mb: 3, backgroundColor: "white", borderRadius: 1 }}
										/>
										<TextField
											fullWidth
											label='Mensaje'
											name='text'
											value={formData.text}
											onChange={handleChange}
											variant='outlined'
											multiline
											rows={4}
											sx={{ mb: 3, backgroundColor: "white", borderRadius: 1 }}
										/>
										<Button
											variant='contained'
											fullWidth
											sx={{ fontWeight: "bold", py: 2, background: "#002e82" }}
											onClick={() => {
												setIsLoadingApp(true);
												handleSendEmail();
											}}
										>
											Enviar
										</Button>
									</Stack>
									<Stack direction={"column"} sx={{ width: "50%", m: "auto", pl: 2.5, color: "#333" }}>
										<Typography variant='h2' sx={{ textAlign: "center", mb: 2 }}>
											{personalizacion?.texto1}
										</Typography>
										<Typography variant='body1' sx={{ maxWidth: "70%", m: "auto", textAlign: "left" }}>
											{personalizacion?.texto2}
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
