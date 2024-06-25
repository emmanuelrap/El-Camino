import { Box, Paper, Stack, Typography } from "@mui/material";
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
	const textVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 100 },
		visible: { opacity: 1, x: 0, transition: { duration: 1 } },
	};
	useEffect(() => {
		return () => {};
	}, []);

	return (
		<>
			<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center", height: "100vh", px: { xs: 2, md: 5 } }}>
				<Box flex={5}>
					<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
						<Typography variant='h1' sx={{ fontWeight: "bold", mb: -1, color: "#81b0e0 " }}>
							#
							<Typewriter words={["DAR"]} loop={Infinity} cursor cursorStyle='_' typeSpeed={400} deleteSpeed={200} delaySpeed={3000} />
						</Typography>
						<Typography variant='h6' sx={{ fontSize: 18, textAlign: "justify", borderColor: "#1976d2", color: "#999", mb: 4 }}>
							Tu generosidad no se detiene.
						</Typography>
					</motion.div>

					<br />
					<br />
					<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
						<Typography variant='h6' sx={{ fontSize: 20, textAlign: "left", borderLeft: 5, pl: 1, mr: 2, borderColor: "#81b0e0", color: "#555" }}>
							Agradecemos profundamente que formes parte de nuestra comunidad. Gracias a tus generosos diezmos y ofrendas, muchas personas han encontrado a Jesús.
						</Typography>

						<Typography variant='h6' sx={{ fontSize: 20, textAlign: "center", pr: 1, mr: 2, mt: 8, borderColor: "#81b0e0", color: "#555" }}>
							Te invitamos a seguir siendo parte de las maravillosas obras que Dios está realizando a través de tu generosidad.
						</Typography>
					</motion.div>
				</Box>
				<Box flex={7}>
					<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
						<Paper
							elevation={3}
							sx={{
								mt: 5,
								p: 2,
								textAlign: "center",
								pb: 6,
								overflow: "hidden",
								position: "relative",
								cursor: "pointer",
								transition: "transform 0.3s ease-in-out",
								"&:hover": { transform: "scale(1.05)" },
							}}
						>
							<motion.img
								src='/images/dar/dar.jpg'
								alt='Retrato'
								style={{
									width: "100%",
									borderRadius: "6px",
									boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
								}}
							/>
						</Paper>
					</motion.div>
				</Box>
			</Stack>
		</>
	);
};

export default Dar;
