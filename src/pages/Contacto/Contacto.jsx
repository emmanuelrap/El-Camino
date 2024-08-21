import { Avatar, Box, Button, Grid, IconButton, Paper, Stack, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import usePersonalization from "../../hooks/usePersonalization";
import { postSendEmail } from "../../api/posts";
import { useAppContext } from "../../context/AppProvider";
import { scrollToTop } from "../../utils/screen";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
const Contacto = () => {
	const { personalizacion } = usePersonalization("CONTACTO");
	const { setIsLoadingApp, handleLoadPage } = useAppContext();
	const telefono = "3112483271";
	const correo = "emmanuelzzz123@gmail.com";
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});

	const [formData, setFormData] = useState({
		name: "",
		email: "",
		text: "",
	});

	const textVariants1 = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	const textVariants2 = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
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
		<Box sx={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.1)", overflow: "hidden", position: "relative", background: "#fafaf6 ", zIndex: 1, pb: 15, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 96%)" }}>
			<img
				src={personalizacion?.imagen1}
				alt='Foreground'
				style={{
					position: "absolute",
					width: "100%",
					height: "120vh",

					zIndex: 2,
				}}
			/>

			<Box sx={{ position: "relative", zIndex: 3, mt: "125vh" }}>
				<Box sx={{ width: "100%" }}>
					<Typography variant='h4' sx={{ textAlign: "center", color: "#333", fontWeight: "bold" }}>
						{personalizacion?.texto1}
					</Typography>
				</Box>
				{/* FORMULARIO E IMAGENES */}
				<Grid container sx={{ textAlign: "center", pb: 8, pt: 5 }}>
					<Grid xs={1} />
					<Grid xs={5} sx={{ pt: 6, px: 5 }}>
						{personalizacion?.galeria[0] && <Avatar src={personalizacion?.galeria[0]} sx={{ borderRadius: 5, width: 350, height: 250, mx: "auto" }} />}
						{personalizacion?.galeria[1] && <Avatar src={personalizacion?.galeria[1]} sx={{ borderRadius: 5, width: 250, height: 250, mt: -10 }} />}
						{personalizacion?.galeria[2] && <Avatar src={personalizacion?.galeria[2]} sx={{ borderRadius: 5, width: 250, height: 200, mx: "auto", mt: -10 }} />}
					</Grid>
					<Grid xs={4.5} sx={{ mx: "auto", mt: 5, ml: 0 }}>
						<Paper sx={{ p: 3 }}>
							{/* COMO PODEMOS AYUDARTE */}
							<Stack direction={"column"} justifyContent='center'>
								<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants1}>
									<Typography variant='h4' sx={{ textAlign: "center", mb: 4, mt: 3, color: "#555" }}>
										{personalizacion?.texto2}
									</Typography>
								</motion.div>
								<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
									<Typography
										variant='body1'
										sx={{
											textAlign: "center",
											maxWidth: 500,
											mx: "auto",
											mb: 10,
											mt: 6,
											fontSize: "1.2rem",
										}}
									>
										{personalizacion?.texto3}
									</Typography>
								</motion.div>
								<Stack direction={"row"} justifyContent='center' spacing={4} sx={{ mb: 4 }}>
									<motion.div whileHover={{ scale: 1.2, rotate: 15 }} whileTap={{ scale: 0.9 }} transition={{ type: "spring", stiffness: 300 }}>
										<IconButton
											href={`https://wa.me/52${telefono}`}
											target='_blank'
											sx={{
												bgcolor: "#25D366",
												color: "white",
												width: 70,
												height: 70,
												"&:hover": { bgcolor: "#128C7E" },
											}}
										>
											<WhatsAppIcon sx={{ fontSize: 40 }} />
										</IconButton>
									</motion.div>

									<motion.div whileHover={{ scale: 1.2, rotate: -15 }} whileTap={{ scale: 0.9 }} transition={{ type: "spring", stiffness: 300 }}>
										<IconButton
											href={`mailto:${correo}`}
											sx={{
												bgcolor: "#1DA1F2",
												color: "white",
												width: 70,
												height: 70,
												"&:hover": { bgcolor: "#0D95E8" },
											}}
										>
											<EmailIcon sx={{ fontSize: 40 }} />
										</IconButton>
									</motion.div>
								</Stack>
							</Stack>
						</Paper>
					</Grid>
				</Grid>
				{personalizacion?.texto4 && (
					<Box sx={{ background: "#fff", textAlign: "center", py: 8 }}>
						<Typography variant='h5' sx={{ maxWidth: 700, mx: "auto" }}>
							{personalizacion?.texto4}
						</Typography>
					</Box>
				)}
			</Box>
		</Box>
	);
};

export default Contacto;
