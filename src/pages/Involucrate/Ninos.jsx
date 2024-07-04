import { Avatar, Box, Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import ContenedorVideo from "../../components/containers/ContenedorVideo";

const Ninos = () => {
	const [isMuted, setIsMuted] = useState(true);
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.2, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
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

	const textVariants = {
		hidden: { opacity: 0, y: 40 },
		visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
	};

	const textVariants2 = {
		hidden: { opacity: 0, y: 60 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaIzquierda = {
		hidden: { opacity: 0, x: -50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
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
			<img
				src='https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fninos%2FKingdom.jpg?alt=media&token=ecd483d1-b50a-4983-9122-56e74db07b8c'
				style={{
					width: "100%",
					height: "105vh",
					// objectFit: "cover",
					// objectPosition: "center",
				}}
			/>

			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='100%'
				sx={{
					background: "rgba(0, 0, 0, 0.1)",
					zIndex: 1,
				}}
			/>

			{/* Contenido con texto */}
			<Box
				position='absolute'
				transform='translate(-50%, -50%)' // Ajuste para centrar verticalmente y hacia la izquierda
				top='78vh'
				left='3%'
				textAlign='center'
				sx={{
					color: "white",
					//	backgroundColor: "rgba(0, 0, 0, 0.6)",

					borderRadius: 1,
					zIndex: 2,
				}}
			>
				<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
					<Typography sx={{ color: "white", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", fontSize: "2rem", textAlign: "left", mb: -2, ml: 0.3 }}>BIENVENIDO A </Typography>
				</motion.div>{" "}
				<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants2}>
					<Typography variant='h2' sx={{ color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", fontSize: "5rem" }}>
						KINGDOM
					</Typography>
				</motion.div>
			</Box>

			{/* -------- LOGO y TEXTO ----------*/}
			<Grid container spacing={2} alignItems='center' sx={{ py: 15, backgroundColor: "#5555a5", color: "#FFF" }}>
				<Grid item xs={1}></Grid>
				<Grid item xs={4}>
					<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
						<motion.img src='/icons/icono2.png' height={200} width={"auto"} style={{ display: "block", marginLeft: "auto", marginRight: "auto" }} />
					</motion.div>
				</Grid>
				<Grid item xs={1}></Grid>
				<Grid item xs={5}>
					<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
						<Typography variant='body1' align='center' textAlign={"justify"}>
							¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
							maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
						</Typography>
						<br />
						<br />
						<Typography variant='h4' align='center' textAlign={"center"}>
							¡Te esperamos!
						</Typography>
					</motion.div>
				</Grid>
			</Grid>

			{/*-------- 2 Columnas --------*/}
			<Grid container spacing={2} alignItems='center' sx={{ py: 15, background: "#000", color: "white" }}>
				<Grid item xs={1} />
				<Grid item xs={4}>
					<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
						<Typography variant='h4' align='center' textAlign={"center"}>
							<strong>Texto</strong>
						</Typography>
						<br />
						<Typography variant='body1' align='center' textAlign={"justify"}>
							¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
							maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
						</Typography>{" "}
					</motion.div>
				</Grid>
				<Grid item xs={1} sx={{ borderRight: 2, borderColor: "#333", height: 220 }} />
				<Grid item xs={1} />
				<Grid item xs={4}>
					<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
						{" "}
						<Typography variant='h4' align='center' textAlign={"center"}>
							<strong>Texto</strong>
						</Typography>{" "}
						<br />
						<Typography variant='body1' align='center' textAlign={"justify"}>
							¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
							maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
						</Typography>
					</motion.div>
				</Grid>
			</Grid>

			{/* ------ Devocional ------- */}
			<Grid container spacing={2} alignItems='center' sx={{ pt: 8, pb: 10, backgroundColor: "#5555a5", color: "#FFF" }}>
				<Grid item xs={0.5} />
				<Grid item xs={3}>
					<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={textVariants}>
						<Typography variant='h4' align='center' textAlign={"center"}>
							<strong>Devocional</strong>
						</Typography>
						<br />
						<Typography variant='body1' align='center' textAlign={"justify"}>
							¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
							maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
						</Typography>
					</motion.div>
				</Grid>

				<Grid item xs={0.5} />
				<Grid item xs={7.5}>
					<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
						<ContenedorVideo src={"/videos/devocional_kingdom.mp4"} borde={3} />
					</motion.div>
				</Grid>
			</Grid>
		</Box>
	);
};

export default Ninos;
