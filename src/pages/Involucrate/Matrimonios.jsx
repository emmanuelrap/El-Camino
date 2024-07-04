import { Avatar, Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Matrimonios = () => {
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
			<img
				src='https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fmatrimonios%2Fmatrimonios%20.png?alt=media&token=9049906d-d105-4ce1-973c-50755b22e76d'
				style={{ width: "100%", height: "110vh" }}
			/>
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='20%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0))",

					zIndex: 1,
				}}
			/>

			<Box
				sx={{
					width: "100%",
					height: "100vh",
					//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9wQPPUq1RzLJvGtOmGAvtamfKWgyjS1awaQ&s')`,
					backgroundColor: "#555",
					backgroundSize: "cover",
					backgroundPosition: "right",

					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					mt: -18,
					clipPath: "polygon(0 0, 100% 20%, 100% 100%, 0 100%)",
				}}
			>
				<Grid container sx={{ height: "100vh" }}>
					<Grid xs={1} />
					<Grid container xs={6} alignItems='center' justifyContent='center'>
						<Box>
							<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ textAlign: "center", color: "white", fontWeight: "bold" }}>
									TITULO
								</Typography>
							</motion.div>{" "}
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h6' sx={{ mt: 3, color: "white", fontWeight: "bold", textAlign: "center" }}>
									Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
									texto texto texto texto texto
								</Typography>
							</motion.div>
							<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h6' sx={{ mt: 3, color: "white", fontWeight: "bold", textAlign: "center", mt: 15 }}>
									Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
									texto texto texto texto texto
								</Typography>
							</motion.div>
						</Box>
					</Grid>

					<Grid container xs={5} alignItems='center' justifyContent='center'>
						<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
							<Typography variant='h1' sx={{ textAlign: "center", color: "white", fontWeight: "bold" }}>
								HOME
							</Typography>
						</motion.div>
					</Grid>
				</Grid>
			</Box>
			<Grid container sx={{ backgroundColor: "#5555a5", height: "100vh" }}>
				<Grid xs={0.5} />
				<Grid container xs={3.5} alignItems='center' justifyContent='center'>
					<Box sx={{ width: "100%" }}>
						<motion.div ref={ref5} initial='hidden' animate={inView5 ? "visible" : "hidden"} variants={textVariants}>
							<Typography variant='h3' sx={{ textAlign: "center", color: "white", fontWeight: "bold" }}>
								FECHAS
							</Typography>

							<Box sx={{ mt: 5, backgroundColor: "#7777c7", p: 15, textAlign: "center", color: "white", fontWeight: "bold" }}>
								<Typography variant='h6'>FECHAS</Typography>
							</Box>
						</motion.div>
					</Box>
				</Grid>
				<Grid xs={0.5} />
				{/* IMAGEN BODAS */}
				<Grid container xs={7} alignItems='center' justifyContent='center'>
					<Grid item>
						<Avatar
							src='https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fmatrimonios%2FBODAS_AGOSTO.png?alt=media&token=da5f2443-5ce6-4da9-b185-3c5a665f14ca'
							sx={{ width: "auto", height: "90%", borderRadius: 3 }}
						/>
					</Grid>
				</Grid>
			</Grid>
		</Box>
	);
};

export default Matrimonios;
