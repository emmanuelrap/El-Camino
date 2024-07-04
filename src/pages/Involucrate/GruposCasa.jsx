import { Avatar, Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";
import MapContainer from "../../components/containers/MapContainer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const GruposCasa = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.1, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.1, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const [ref3, inView3] = useInView({
		triggerOnce: false,
		threshold: 0.1, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref5, inView5] = useInView({
		triggerOnce: false,
		threshold: 0.1, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});
	const [ref, inView4] = useInView({
		triggerOnce: false,
		threshold: 0.1, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const textVariants = {
		hidden: { opacity: 0, y: 40 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	const textVariants2 = {
		hidden: { opacity: 0, y: 80 },
		visible: { opacity: 1, y: 0, transition: { duration: 2 } },
	};

	const imageVariantsEntradaIzquierda = {
		hidden: { opacity: 0, x: -50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1 } },
	};
	return (
		<Box sx={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)", overflow: "hidden", position: "relative", background: "white", zIndex: 1 }}>
			<img
				src='https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fgrupos%2Fgrupos_casa_3.png?alt=media&token=796bf928-1af1-45f7-990f-e2f263e00343'
				style={{ width: "100%", height: "100vh" }}
			/>
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='150%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0))",
					zIndex: 1,
				}}
			/>

			<Box
				sx={{
					position: "absolute",
					top: "50vh",
					left: "50%",
					transform: "translate(-50%, -50%)",
					color: "#fff",
					zIndex: 2,
				}}
			>
				{/* <motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
					<Typography sx={{ maxWidth: 500 }}>
						Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
						texto texto
					</Typography>
				</motion.div> */}
			</Box>
			{/* texto */}

			<Box
				sx={{
					width: "100%",
					height: "100vh",
					background: "#fff",
					//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9wQPPUq1RzLJvGtOmGAvtamfKWgyjS1awaQ&s')`,
					backgroundSize: "cover",
					backgroundPosition: "left",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					color: "#555",
					mt: -2,
				}}
			>
				{/*-------- 2 Columnas --------*/}
				<Grid container spacing={2} alignItems='center'>
					<Grid item xs={1} />
					<Grid item xs={4}>
						<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
							<Typography variant='h4' align='center' textAlign={"center"}>
								<strong> ¿QUÉ SON?</strong>
							</Typography>
							<br />
						</motion.div>
						<motion.div ref={ref1} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
							<Typography variant='body1' align='center' textAlign={"justify"}>
								¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
								maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
							</Typography>
						</motion.div>
					</Grid>
					<Grid item xs={1} sx={{ borderRight: 2, borderColor: "#333", height: 250 }} />
					<Grid item xs={1} />
					<Grid item xs={4}>
						<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
							<Typography variant='h4' align='center' textAlign={"center"}>
								<strong>¿POR QUÉ?</strong>
							</Typography>{" "}
						</motion.div>
						<br />
						<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
							<Typography variant='body1' align='center' textAlign={"justify"}>
								¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
								maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
							</Typography>
						</motion.div>
					</Grid>
					<Grid item xs={3} />
					<Grid item xs={6} sx={{ mt: 5 }}>
						<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
							<Typography variant='h4' align='center' textAlign={"center"}>
								<strong>SEDES</strong>
							</Typography>{" "}
							<br />
						</motion.div>
						<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants2}>
							<Typography variant='body1' align='center' textAlign={"justify"}>
								¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
								maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
							</Typography>
						</motion.div>
					</Grid>
				</Grid>
			</Box>
			{/*-------- MAPA--------*/}
			<Box border={1} borderColor='#E2b753' sx={{ height: { xs: "50vh", sm: "75vh" }, m: 2 }}>
				<MapContainer lat={parseFloat("19.3526324")} lng={parseFloat("-99.0570639")} height='100%' width='100%' />
			</Box>
		</Box>
	);
};

export default GruposCasa;
