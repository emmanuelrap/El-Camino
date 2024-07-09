import { Avatar, Box, Paper, Stack, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Typewriter } from "react-simple-typewriter";

const Dar = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});
	const [ref3, inView3] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});
	const textVariants1 = {
		hidden: { opacity: 0, y: 10 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	const textVariants2 = {
		hidden: { opacity: 0, y: 40 },
		visible: { opacity: 1, y: 0, transition: { duration: 2 } },
	};

	const textVariants3 = {
		hidden: { opacity: 0, y: 40 },
		visible: { opacity: 1, y: 0, transition: { duration: 3 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 100 },
		visible: { opacity: 1, x: 0, transition: { duration: 1 } },
	};

	useEffect(() => {
		return () => {};
	}, []);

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
					height: "110vh",
					px: { xs: 2, md: 5 },
					overflow: "hidden",
					"&::before": {
						content: '""',
						position: "absolute",
						top: 0,
						left: 0,
						width: "100%",
						height: "100%",
						backgroundImage: "url('https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fdar%2Fdar.jpg?alt=media&token=1b9f65af-f6fe-41cd-b163-4005d80d27f1')",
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
				<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center", height: "100%", width: "100%", position: "relative", zIndex: 2, mt: -10 }}>
					<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants1}>
						<Typography variant='h1' sx={{ fontWeight: "bold", mb: -2, color: "#FFF " }}>
							#
							<Typewriter words={["DAR"]} loop={Infinity} cursor cursorStyle='_' typeSpeed={400} deleteSpeed={200} delaySpeed={3000} />
						</Typography>
						<Typography variant='h6' sx={{ fontSize: 22, textAlign: "justify", borderColor: "#1976d2", color: "#bbb", mt: 1 }}>
							Tu generosidad no se detiene.
						</Typography>
					</motion.div>

					{/* <motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
							<Typography variant='h6' sx={{ fontSize: 20, textAlign: "left", borderLeft: 5, pl: 1, mr: 2, borderColor: "#81b0e0", color: "#ddd" }}>
								Agradecemos profundamente que formes parte de nuestra comunidad. Gracias a tus generosos diezmos y ofrendas, muchas personas han encontrado a Jesús.
							</Typography>
						</motion.div>

						<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants3}>
							<Box sx={{ mt: 5, border: 2, p: 8, textAlign: "center", color: "white", fontWeight: "bold" }}>
								<Typography variant='h6'>DATOS BANCARIOS</Typography>
							</Box>
						</motion.div> */}
				</Stack>
			</Box>
			{/* GRACIAS x TU generosidad */}
			<Stack direction={"row"} sx={{ color: "white", alignItems: "center", justifyContent: "center", height: "80vh", backgroundColor: "#fff" }}>
				<Typography variant='h2' sx={{ maxWidth: 500, textAlign: "center", color: "#888" }}>
					<strong>
						<span style={{ color: "#555" }}>Gracias</span>
					</strong>{" "}
					por tu generosidad
				</Typography>
				<Avatar src='/images/gracias/gracias-mano.png' sx={{ width: 200, height: "AUTO", borderRadius: 0, ml: 5 }} />
			</Stack>
		</Box>
	);
};

export default Dar;
