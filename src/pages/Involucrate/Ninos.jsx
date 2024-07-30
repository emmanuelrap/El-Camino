import { Avatar, Box, Grid, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import ContenedorVideo from "../../components/containers/ContenedorVideo";
import { scrollToTop } from "../../utils/screen";
import usePersonalization from "../../hooks/usePersonalization";

const Ninos = () => {
	const { personalizacion, setReload } = usePersonalization("NINOS");
	const [isMuted, setIsMuted] = useState(true);
	const [rotation, setRotation] = useState(0);
	const [rotation2, setRotation2] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setRotation((prevRotation) => (prevRotation === 0 ? 20 : 0));
		}, 1000);

		return () => clearInterval(interval); // Limpia el intervalo al desmontar el componente
	}, []);

	useEffect(() => {
		const interval = setInterval(() => {
			setRotation2((prevRotation) => (prevRotation === 0 ? 40 : 0));
		}, 1000);

		return () => clearInterval(interval); // Limpia el intervalo al desmontar el componente
	}, []);
	useEffect(() => {
		scrollToTop();
	}, []);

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

	const [ref5, inView5] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const [ref6, inView6] = useInView({
		triggerOnce: false,
		threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
	});

	const textVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
	};

	const textVariants2 = {
		hidden: { opacity: 0, y: 40 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaIzquierda = {
		hidden: { opacity: 1, x: -50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 20 },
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
				src={personalizacion?.imagen1}
				style={{
					width: "100%",
					height: "105vh",
					zIndex: 99,
					// objectFit: "cover",
					// objectPosition: "center",
				}}
			/>
			<img src='/icons/ninos/kingdom_icon_23.png' style={{ width: "200px", height: "auto", position: "absolute", top: "5vh", right: "5vh" }} />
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
				top='80vh'
				left='1%'
				textAlign='center'
				sx={{
					color: "white",
					//	backgroundColor: "rgba(0, 0, 0, 0.6)",

					borderRadius: 1,
					zIndex: 3,
				}}
			>
				<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
					<Typography sx={{ color: "white", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", fontSize: "2rem", textAlign: "left", mb: -2, ml: 0.3 }}>BIENVENIDO A </Typography>
				</motion.div>{" "}
				<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants2}>
					<Typography variant='h2' sx={{ color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", fontSize: "5rem" }}>
						KINGDOM
					</Typography>
				</motion.div>
			</Box>

			{/* -------- primeras 2 columnas----------*/}
			<Grid container spacing={2} alignItems='flex-start' sx={{ pt: 15, backgroundColor: "#fff", color: "#333", position: "relative" }}>
				<Grid item xs={2}></Grid>
				<Grid item xs={3.5}>
					<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
						<motion.img src='/icons/ninos/kingdom_icon_23.png' height={180} width={"auto"} style={{ display: "block", marginLeft: "auto", marginRight: "auto" }} />
						<Typography variant='h4' sx={{ fontWeight: "bold", mt: 3 }}>
							BABY LAND
						</Typography>
						<Typography variant='h5' sx={{ fontWeight: "bold", mb: 3, ml: 1 }}>
							(Meses a 2 años)
						</Typography>
						<Typography sx={{ textAlign: "left", fontSize: "1.4rem", lineHeight: 1.2 }}>
							Contamos con área ideal para cuidado de bebés de etapa maternal hasta primera infancia, nuestras maestras son las encargadas de brindar los cuidados necesarios que necesitan los
							pequeños, así como enseñanza de conceptos básicos acerca de Dios.
						</Typography>
					</motion.div>
				</Grid>
				<Grid item xs={1}></Grid>
				<Grid item xs={3.5}>
					<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
						<motion.img src='/icons/ninos/kingdom_icon_23.png' height={180} width={"auto"} style={{ display: "block", marginLeft: "auto", marginRight: "auto" }} />
						<Typography variant='h4' sx={{ fontWeight: "bold", mt: 3 }}>
							FANTASY LAND
						</Typography>
						<Typography variant='h5' sx={{ fontWeight: "bold", mb: 3, ml: 1 }}>
							(3 a 5 años)
						</Typography>
						<Typography sx={{ textAlign: "left", fontSize: "1.4rem", lineHeight: 1.2 }}>
							Grupo de etapa preescolar donde los niños juegan y aprenden mientras se divierten con sus compañeros, además de descubrir quien es Dios para sus vidas y como comunicarse con él.
						</Typography>
					</motion.div>
				</Grid>
				{/* ============ I C O N O S ================ */}
				<Box
					// FIGURA VERDE ARR-DER
					component='img'
					src='/icons/ninos/kingdom_icon(4).png'
					sx={{
						position: "absolute",
						top: "-10vh",
						right: "-68vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "150vh",
						rotate: "20deg",
						zIndex: 1,
					}}
				/>
				<Box
					// LISTON ARR-DER
					component='img'
					src='/icons/ninos/kingdom_icon(25).png'
					sx={{
						position: "absolute",
						top: "-10vh",
						right: "-60vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "120vh",
						rotate: "-20deg",
						zIndex: 2,
					}}
				/>

				<Box
					// LISTON INF-IZ
					component='img'
					src='/icons/ninos/kingdom_icon(25).png'
					sx={{
						position: "absolute",
						top: "210vh",
						left: "-50vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "100vh",
						zIndex: 2,
					}}
				/>
				<Box
					// resorte naranja MED-izq
					component='img'
					src='/icons/ninos/kingdom_icon(12).png'
					sx={{
						position: "absolute",
						top: "225vh",
						left: "-0vh",
						width: "auto",
						height: "30vh",
						rotate: `${rotation2}deg`,
						zIndex: 2,
					}}
				/>

				<Box
					// cara ARR-DER
					component='img'
					src='/icons/ninos/kingdom_icon(9).png'
					sx={{
						position: "absolute",
						top: "10vh",
						right: "-10vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "60vh",
						rotate: `${rotation2 - 0}deg`,
						zIndex: 2,
					}}
				/>

				<Box
					// Curva negra MED-DER
					component='img'
					src='/icons/ninos/kingdom_icon(13).png'
					sx={{
						position: "absolute",
						top: "105vh",
						right: "-20vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "40vh",
						rotate: "-20deg",
						zIndex: 2,
					}}
				/>
				<Box
					// cosa azul   MED-DER
					component='img'
					src='/icons/ninos/kingdom_icon(11).png'
					sx={{
						position: "absolute",
						top: "175vh",
						right: "-5vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "30vh",
						rotate: "0deg",
						zIndex: 2,
					}}
				/>
				<Box
					// resorte naranja MED-DER
					component='img'
					src='/icons/ninos/kingdom_icon(21).png'
					sx={{
						position: "absolute",
						top: "130vh",
						right: "-20vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "50vh",
						rotate: `${rotation2}deg`,
						zIndex: 2,
					}}
				/>

				{/* //flecha bnegra */}
				<Box
					component='img'
					src='/icons/ninos/kingdom_icon(17).png'
					sx={{
						position: "absolute",
						top: "260vh",
						right: "10vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "25vh",
						rotate: `${rotation + 180}deg`,
						zIndex: 2,
					}}
				/>

				<Box
					// cosa amarailla INF-DER 2
					component='img'
					src='/icons/ninos/kingdom_icon(27).png'
					sx={{
						position: "absolute",
						top: "235vh",
						right: "-20vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "100vh",
						rotate: "23.5deg",
						zIndex: 2,
					}}
				/>
				<Box
					// corona INF-IZQ
					component='img'
					src='/icons/ninos/kingdom_icon(15).png'
					sx={{
						position: "absolute",
						top: "170vh",
						left: "3vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "30vh",
						rotate: `${rotation2 - 20}deg`,
						zIndex: 2,
					}}
				/>
				<Box
					// cosa naranja INF-IZQ 1
					component='img'
					src='/icons/ninos/kingdom_icon(6).png'
					sx={{
						position: "absolute",
						top: "235vh",
						left: "-40vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "80vh",
						rotate: "80deg",
						zIndex: 2,
					}}
				/>

				<Box
					// crayola INF-IZQ
					component='img'
					src='/icons/ninos/kingdom_icon(10).png'
					sx={{
						position: "absolute",
						top: "270vh",
						left: "50vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "35vh",
						rotate: "20deg",
						zIndex: 2,
					}}
				/>

				<Box
					// exclamacion INF-IZQ
					component='img'
					src='/icons/ninos/kingdom_icon(2).png'
					sx={{
						position: "absolute",
						top: "260vh",
						left: "73vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "18vh",
						rotate: `${rotation}deg`,
						zIndex: 2,
					}}
				/>

				<Box
					// liston MED-IZQ
					component='img'
					src='/icons/ninos/kingdom_icon(26).png'
					sx={{
						position: "absolute",
						top: "60vh",
						left: "-100vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "140vh",
						rotate: "0deg",
						zIndex: 2,
					}}
				/>

				<Box
					// curva MED-IZQ
					component='img'
					src='/icons/ninos/kingdom_icon(20).png'
					sx={{
						position: "absolute",
						top: "100vh",
						left: "0vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "35vh",
						rotate: `${rotation - 20}deg`,
						zIndex: 2,
					}}
				/>

				<Box
					// mancha amarilla  ARR-IZQ
					component='img'
					src='/icons/ninos/kingdom_icon(7).png'
					sx={{
						position: "absolute",
						top: "-5vh",
						left: "-50vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "90vh",
						rotate: "0deg",
						zIndex: 2,
					}}
				/>

				{/* //flecha bnegra */}
				<Box
					component='img'
					src='/icons/ninos/kingdom_icon(8).png'
					sx={{
						position: "absolute",
						top: "-10vh",
						left: "5vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "50vh",
						rotate: `${rotation + 120}deg`,
						zIndex: 2,
					}}
				/>

				<Box
					// cosa azul   ARR-IZQ
					component='img'
					src='/icons/ninos/kingdom_icon(5).png'
					sx={{
						position: "absolute",
						top: "-7vh",
						left: "80vh",
						width: "auto", // ajusta el tamaño según sea necesario
						height: "40vh",
						rotate: "0deg",
						zIndex: 2,
					}}
				/>
			</Grid>
			{/* -------- segundas 2 columnas----------*/}
			<Grid container spacing={2} alignItems='flex-start' sx={{ pt: 5, backgroundColor: "#fff", color: "#333" }}>
				<Grid item xs={2}></Grid>
				<Grid item xs={3.5}>
					<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
						<motion.img src='/icons/ninos/kingdom_icon_23.png' height={180} width={"auto"} style={{ display: "block", marginLeft: "auto", marginRight: "auto" }} />
						<Typography variant='h4' sx={{ fontWeight: "bold", mt: 3 }}>
							ADVENTURE LAND
						</Typography>
						<Typography variant='h5' sx={{ fontWeight: "bold", mb: 3, ml: 1 }}>
							(6 a 8 años)
						</Typography>
						<Typography sx={{ textAlign: "left", fontSize: "1.4rem", lineHeight: 1.2 }}>
							Grupo de etapa primaria en la cual los niños pueden relacionar las enseñanzas de Bíblicas con su entorno para que de esta forma formen convicciones acerca de quien es Dios.
						</Typography>
					</motion.div>
				</Grid>
				<Grid item xs={1}></Grid>
				<Grid item xs={3.5}>
					<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
						<motion.img src='/icons/ninos/kingdom_icon_23.png' height={180} width={"auto"} style={{ display: "block", marginLeft: "auto", marginRight: "auto" }} />
						<Typography variant='h4' sx={{ fontWeight: "bold", mt: 3 }}>
							TOMORROW LAND
						</Typography>
						<Typography variant='h5' sx={{ fontWeight: "bold", mb: 3, ml: 1 }}>
							(9 a 11 años)
						</Typography>
						<Typography sx={{ textAlign: "left", fontSize: "1.4rem", lineHeight: 1.2 }}>
							Grupo de etapa pre-teens donde los adolescentes pueden explorar vivencias reales con Dios acerca de sus promesas.
						</Typography>
					</motion.div>
				</Grid>
			</Grid>

			<Box sx={{ height: "80px", width: "100%", background: "#fff" }}></Box>
			{/* ------ Devocional ------- */}
			<Grid container spacing={2} alignItems='center' sx={{ pt: 5, pb: 20, backgroundColor: "#fff", color: "#111" }}>
				<Grid item xs={2} />
				<Grid item xs={4}>
					<motion.div ref={ref6} initial='hidden' animate={inView6 ? "visible" : "hidden"} variants={textVariants}>
						<Typography variant='h4' textAlign={"left"}>
							<strong>DEVOCIONAL</strong>
						</Typography>
						<br />
						<Typography variant='h4' align='center' textAlign={"left"} sx={{ fontSize: "1.4rem", fontFamily: "Abyssinica SI" }}>
							¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
							maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
						</Typography>
					</motion.div>
				</Grid>

				<Grid item xs={0.5} />
				<Grid item xs={5}>
					<motion.div ref={ref6} initial='hidden' animate={inView6 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
						<ContenedorVideo src={"/videos/devocional_kingdom.mp4"} borde={3} />
					</motion.div>
				</Grid>
			</Grid>
		</Box>
	);
};

export default Ninos;
