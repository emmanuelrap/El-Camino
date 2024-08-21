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

const Mujeres = () => {
	const { personalizacion, setReload } = usePersonalization("MUJERES");
	const { handleLoadPage } = useAppContext();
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
					<Grid container key={index} sx={{ mb: 8 }}>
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
								<Typography sx={{ color: "text.secondary", mb: 1 }}>{sede.direccion}</Typography>
								<Typography sx={{ color: "text.secondary", mb: 1 }}>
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
									<Typography sx={{ color: "text.secondary", mb: 1 }}>{nextSede.direccion}</Typography>
									<Typography sx={{ color: "text.secondary", mb: 1 }}>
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
		<Box sx={{ overflow: "hidden", position: "relative", background: "#f7eeee", zIndex: 1 }}>
			<img src={personalizacion?.imagen6} style={{ width: "100%", height: "120vh", position: "absolute", top: "3vh", right: "-5vh" }} />{" "}
			<img src={personalizacion?.imagen1} style={{ width: "100%", height: "120vh", opacity: 0.5, objectFit: "cover" }} />
			{/* <img src={personalizacion?.imagen6} style={{ width: "300px", height: "auto", position: "absolute", top: "3vh", right: "-5vh" }} /> */}
			{/* Opacidad para que se vea la barra de navegacion */}
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='20%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0))",
					zIndex: 1,
				}}
			/>
			<Stack
				sx={{
					width: "100%",
					height: "350px",
					justifyContent: "center", // Centra el contenido horizontalmente
					alignItems: "center", // Centra el contenido verticalmente
					textAlign: "center",
					zIndex: 1,
				}}
			>
				<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
					<Typography variant='h4' sx={{ color: "#333", fontWeight: "bold", mb: 5, width: 700 }}>
						{personalizacion?.texto1}
					</Typography>
				</motion.div>

				<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
					<Typography sx={{ color: "#555", width: 800 }}>{personalizacion?.texto2}</Typography>
				</motion.div>
			</Stack>
			<Box
				sx={{
					width: "100%",

					//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ZNV42QVRSFomO9_c4pe9ZOTuz86m9B85lA&s')`,

					backgroundSize: "cover",
					backgroundPosition: "left",
					pb: 2,
					mt: -2,
					zIndex: 1,
				}}
			>
				{/* SECCION FECHAs */}
				<Grid container sx={{ backgroundColor: "#fdf3fd", py: 5 }}>
					<Grid xs={0.5} />
					<Grid container xs={3.5} alignItems='center' justifyContent='center'>
						<Box sx={{ width: "100%" }}>
							<motion.div ref={ref5} initial='hidden' animate={inView5 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ textAlign: "center", color: "#333", fontWeight: "bold" }}>
									{personalizacion?.texto3}
								</Typography>

								<Box sx={{ mt: 5, textAlign: "center", color: "white", fontWeight: "bold" }}>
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
					<Grid xs={0.5} />
					{/* IMAGEN BODAS */}
					<Grid container xs={7} alignItems='center' justifyContent='center'>
						<Grid item>
							<SliderImagesContainer duration={3500} images={personalizacion?.imagen2} height={350} width={600} />
						</Grid>
					</Grid>
				</Grid>
				{/* S E D E S */}
				<Grid container sx={{ maxWidth: 1000, mx: "auto", backgroundColor: "#f7eeee" }}>
					<Grid item xs={12}>
						<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={textVariants}>
							<Typography variant='h4' sx={{ textAlign: "center", color: "#333", fontWeight: "bold", pt: 5, pb: 5 }}>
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

export default Mujeres;
