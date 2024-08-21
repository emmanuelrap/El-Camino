import { Avatar, Box, Divider, Grid, Icon, IconButton, Stack, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import usePersonalization from "../../hooks/usePersonalization";
import ChurchIcon from "@mui/icons-material/Church";
import PhoneIcon from "@mui/icons-material/Phone";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import HomeIcon from "@mui/icons-material/Home";
import { scrollToTop } from "../../utils/screen";
import { useAppContext } from "../../context/AppProvider";
import SliderImagesContainer from "../../components/containers/SliderImagesContainer";

const MujeresMob = () => {
	const { personalizacion, setReload } = usePersonalization("MUJERES");
	const { handleLoadPage, isInDesktop } = useAppContext();
	const [ref1, inView1] = useInView({
		threshold: 0.05, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref2, inView2] = useInView({
		threshold: 0.05, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const [ref3, inView3] = useInView({
		threshold: 0.05, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref4, inView4] = useInView({
		triggerOnce: false,
		threshold: 0.05, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref5, inView5] = useInView({
		threshold: 0.05, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const textVariants = {
		hidden: { opacity: 0, y: 25 },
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

	useEffect(() => {
		handleLoadPage();
		scrollToTop();
	}, []);

	// Función para renderizar pares de elementos
	const renderSedes = () => {
		return personalizacion?.sedes.map((sede, index) => {
			// Se asegura que los elementos se muestren en pares
			if (index % 2 === 0) {
				const nextSede = personalizacion?.sedes[index + 1];
				return (
					<Grid container key={index} sx={{ mb: 5, mx: 3 }}>
						<Grid item xs={12} md={6}>
							<Stack
								direction='column'
								spacing={1}
								alignItems='center'
								sx={{
									width: "100%",
									maxWidth: 400,
									mx: "auto",
									textAlign: "center",
								}}
							>
								<IconButton
									sx={{
										width: 100,
										height: 100,
										border: "2px solid #666",
										borderRadius: "50%",
										p: 1,

										backgroundColor: "#fb8786",
										"&:hover": {
											backgroundColor: "#e85b5a  ",
										},
									}}
								>
									<HomeIcon sx={{ width: 45, height: 45, color: "white" }} />
								</IconButton>
								<Typography variant='h6' sx={{ fontWeight: "bold", mb: 1, py: 1.5 }}>
									{sede.nombre}
								</Typography>
								<Typography variant='body1' sx={{ color: "text.secondary", mb: 1 }}>
									{sede.direccion}
								</Typography>
								<Typography variant='body1' sx={{ color: "text.secondary", mb: 1 }}>
									<AccessTimeIcon sx={{ fontSize: 18, mb: -0.4, mr: 0.4 }} />
									{sede.horario} &nbsp;&nbsp;&nbsp;&nbsp; <PhoneIcon sx={{ fontSize: 16, mb: -0.4, mr: 0.4 }} />
									{sede.celular}
								</Typography>
							</Stack>
						</Grid>
						{nextSede && (
							<Grid item xs={12} md={6}>
								<Stack
									direction='column'
									spacing={1}
									alignItems='center'
									sx={{
										mt: 5,
										width: "100%",
										maxWidth: 400,
										mx: "auto",
										textAlign: "center",
									}}
								>
									<IconButton
										sx={{
											width: 100,
											height: 100,
											border: "2px solid #666",
											borderRadius: "50%",
											p: 1,
											backgroundColor: "#fb8786 ",
											"&:hover": {
												backgroundColor: "#e85b5a ",
											},
										}}
									>
										<HomeIcon sx={{ width: 45, height: 45, color: "white" }} />
									</IconButton>
									<Typography variant='h6' sx={{ fontWeight: "bold", mb: 1, py: 1.5 }}>
										{nextSede.nombre}
									</Typography>
									<Typography variant='body1' sx={{ color: "text.secondary", mb: 1 }}>
										{nextSede.direccion}
									</Typography>
									<Typography variant='body1' sx={{ color: "text.secondary", mb: 1 }}>
										<AccessTimeIcon sx={{ fontSize: 18, mb: -0.4, mr: 0.4 }} />
										{nextSede.horario} &nbsp;&nbsp;&nbsp;&nbsp; <PhoneIcon sx={{ fontSize: 16, mb: -0.4, mr: 0.4 }} />
										{nextSede.celular}
									</Typography>
								</Stack>
							</Grid>
						)}
					</Grid>
				);
			}
			return null;
		});
	};

	return (
		<Box sx={{ overflow: "hidden", position: "relative", background: "white", zIndex: 1 }}>
			<img src={personalizacion?.imagen1} style={{ width: "100%", height: "40vh", objectFit: "cover" }} />
			<Stack
				sx={{
					px: 2,
					mt: -1,
					backgroundColor: "#f7eeee", //crema
					pt: 3,
					justifyContent: "center", // Centra el contenido horizontalmente
					alignItems: "center", // Centra el contenido verticalmente
					textAlign: "center",
					zIndex: 1,
				}}
			>
				<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
					<Typography variant='h4' sx={{ color: "#333", fontWeight: "bold", mb: 5 }}>
						{personalizacion?.texto1}
					</Typography>
				</motion.div>

				<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
					<Typography variant='h6' sx={{ color: "#555" }}>
						{personalizacion?.texto2}
					</Typography>
				</motion.div>
				<Box sx={{ mx: 3, backgroundColor: "#fdf3fd", width: "100%", mt: 3 }}>
					{/* rosa */}
					<SliderImagesContainer duration={3500} images={personalizacion?.imagen2} height={250} width={"100%"} />
				</Box>
			</Stack>

			<Box
				sx={{
					width: "100%",
					backgroundColor: "#fdf3fd",
					backgroundSize: "cover",
					backgroundPosition: "left",

					pt: 4,
					zIndex: 1,
				}}
			>
				{/* SECCION FECHAs */}
				<Grid container sx={{ backgroundColor: "#fafaf6", px: 3 }}>
					<Box sx={{ width: "100%" }}>
						<motion.div ref={ref5} initial='hidden' animate={inView5 ? "visible" : "hidden"} variants={textVariants}>
							<Typography variant='h4' sx={{ textAlign: "center", color: "#333", fontWeight: "bold", pt: 5 }}>
								{personalizacion?.texto3}
							</Typography>

							<Box sx={{ mt: 5, textAlign: "center", color: "white", fontWeight: "bold", pb: 5 }}>
								{personalizacion?.fechas.map((fecha, index) => (
									<>
										{index !== 0 && <Divider sx={{ my: 1 }} />}

										<Typography>{fecha}</Typography>
									</>
								))}
							</Box>
						</motion.div>
					</Box>
				</Grid>
				{/* S E D E S */}
				<Grid container sx={{ maxWidth: 1000, mx: "auto", backgroundColor: "#fdf3fd" }}>
					<Grid item xs={12}>
						<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={textVariants}>
							<Typography variant='h4' sx={{ textAlign: "center", fontWeight: "bold", pt: 5, pb: 5, mx: 3 }}>
								SEDES
							</Typography>
						</motion.div>
					</Grid>
					{renderSedes()}
				</Grid>
			</Box>
		</Box>
	);
};

export default MujeresMob;
