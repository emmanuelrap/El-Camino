import { Avatar, Box, Divider, Grid, Stack, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import usePersonalization from "../../hooks/usePersonalization";
import { scrollToTop } from "../../utils/screen";
import { useAppContext } from "../../context/AppProvider";
import SliderImagesContainer from "../../components/containers/SliderImagesContainer";

const Matrimonios = () => {
	const { handleLoadPage } = useAppContext();
	const { personalizacion, setReload } = usePersonalization("MATRIMONIOS");
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref3, inView3] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const [ref4, inView4] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const [ref5, inView5] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref6, inView6] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const textVariants = {
		hidden: { opacity: 0, y: 25 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaIzquierda = {
		hidden: { opacity: 0, x: -50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	useEffect(() => {
		handleLoadPage();
		scrollToTop();
	}, []);

	return (
		<Box sx={{ overflow: "hidden", position: "relative", background: "white", zIndex: 1 }}>
			<img
				src={personalizacion?.imagen1}
				style={{
					width: "100%",
					height: "120vh",
					objectFit: "cover",
				}}
			/>
			{/* logo */}
			<img src={personalizacion?.imagen4} style={{ width: "800px", height: "auto", position: "absolute", top: "-20vh", right: "-40vh" }} />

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

			<Box
				sx={{
					width: "100%",
					backgroundColor: "#f7eeee",
					backgroundSize: "cover",
					backgroundPosition: "right",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					py: 6,
					mt: -1,
				}}
			>
				<Grid container>
					<Grid xs={0.5} />

					<Grid container xs={5} alignItems='center' justifyContent='center'>
						<Box>
							<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
								<SliderImagesContainer duration={3500} images={personalizacion?.imagen2} height={350} width={550} />
								{/* <Avatar src={personalizacion?.imagen2} sx={{ width: "auto", height: "90%", borderRadius: 3 }} /> */}
							</motion.div>
						</Box>
					</Grid>
					<Grid xs={0.5} />
					<Grid container xs={5} alignItems='center' justifyContent='center'>
						<Box>
							<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ textAlign: "center", color: "#333", fontWeight: "bold" }}>
									{personalizacion?.texto1}
								</Typography>
							</motion.div>{" "}
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h6' sx={{ color: "#666", textAlign: "center", mt: 5 }}>
									{personalizacion?.texto2}
								</Typography>
							</motion.div>
							<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h6' sx={{ color: "#666", textAlign: "center", mt: 5 }}>
									{personalizacion?.texto3}
								</Typography>
							</motion.div>
						</Box>
					</Grid>
				</Grid>
			</Box>
			{/* SECCION FECHAs */}
			<Grid container sx={{ backgroundColor: "#fae2e8", py: 6 }}>
				<Grid xs={0.5} />
				<Grid container xs={3.5} alignItems='center' justifyContent='center'>
					<Box sx={{ width: "100%" }}>
						<motion.div ref={ref5} initial='hidden' animate={inView5 ? "visible" : "hidden"} variants={textVariants}>
							<Typography variant='h3' sx={{ textAlign: "center", color: "#333", fontWeight: "bold" }}>
								{personalizacion?.texto4}
							</Typography>

							<Box sx={{ mt: 5, textAlign: "center", color: "white", fontWeight: "bold" }}>
								{personalizacion?.fechas.map((fecha, index) => (
									<>
										{" "}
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
						<motion.div ref={ref6} initial='hidden' animate={inView6 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
							<SliderImagesContainer duration={3500} images={personalizacion?.imagen3} height={350} width={550} />
						</motion.div>
					</Grid>
				</Grid>
			</Grid>
		</Box>
	);
};

export default Matrimonios;
