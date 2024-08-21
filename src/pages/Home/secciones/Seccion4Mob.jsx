import React from "react";
import { Box, Stack, Typography, Button, IconButton } from "@mui/material";
import ChurchIcon from "@mui/icons-material/Church";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import MapIcon from "@mui/icons-material/Map";

const Seccion4Mob = ({ personalizacion }) => {
	const [ref1, inView1] = useInView({ threshold: 0.2 });
	const [ref2, inView2] = useInView({ threshold: 0.2 });
	const [ref3, inView3] = useInView({ threshold: 0.2 });
	const [ref4, inView4] = useInView({ threshold: 0.2 });

	const textVariants = {
		hidden: { opacity: 0, y: 25 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaIzquierda = {
		hidden: { opacity: 0, x: -50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	return (
		<Box sx={{ pb: 5, mx: 2, pt: 5, clipPath: "polygon(0 0, 100% 0, 100% 97.5%, 0 100%)" }}>
			<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
				<Stack
					direction='column'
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
							width: 80,
							height: 80,
							border: "1px solid #999",
							borderRadius: "50%",
							p: 1,
							backgroundColor: "#E2b753",
						}}
					>
						<ChurchIcon sx={{ width: 45, height: 45, color: "white" }} />
					</IconButton>
					<Typography variant='h6' sx={{ fontWeight: "bold", mb: 1, py: 1, color: "#555" }}>
						IZTAPALAPA, CDMX
					</Typography>
					<Typography variant='body1' sx={{ color: "text.secondary", mb: 1, fontSize: "0.9rem", color: "#888" }}>
						Campaña del Ébano 1817, U.H. Vicente Guerrero, Iztapalapa, 09200 Ciudad de México, CDMX
					</Typography>
					<Link
						to='https://maps.google.com/?q=Campaña+del+Ébano+1817,+U.H.+Vicente+Guerrero,+Iztapalapa,+09200+Ciudad+de+México,+CDMX'
						target='_blank'
						rel='noopener noreferrer'
						style={{
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							textDecoration: "none",
						}}
					>
						<Button
							variant='outlined'
							color='primary'
							sx={{ border: "1px solid #fff", borderRadius: 3, fontWeight: "bold", color: "#888", borderColor: "#aaa", width: 280, mx: "auto", mt: 1, mb: 2, background: "#fff" }}
						>
							Ver en el Mapa <MapIcon sx={{ ml: 1, width: 18, height: 18, mt: -0.3 }} />
						</Button>
					</Link>
				</Stack>
			</motion.div>
			<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
				<Stack
					direction='column'
					spacing={1}
					alignItems='center'
					sx={{
						width: "100%",
						maxWidth: 400,
						mx: "auto",
						mt: 4,
						textAlign: "center",
					}}
				>
					<IconButton
						sx={{
							width: 80,
							height: 80,
							border: "1px solid #999",
							borderRadius: "50%",
							p: 1,
							backgroundColor: "#E2b753",
						}}
					>
						<ChurchIcon sx={{ width: 40, height: 40, color: "white" }} />
					</IconButton>
					<Typography variant='h6' sx={{ fontWeight: "bold", mb: 1, py: 1.5, color: "#555" }}>
						LOS REYES, ESTADO DE MÉXICO
					</Typography>
					<Typography variant='body1' sx={{ color: "text.secondary", mb: 1, fontSize: "0.9rem" }}>
						Avenida Puebla 32, Cp 56400 Los Reyes Acaquilpan, Estado de México, Mexico, 56400
					</Typography>
					<Link
						to='https://maps.google.com/?q=Avenida+Puebla+32,+Cp+56400+Los+Reyes+Acaquilpan,+Estado+de+México,+Mexico,+56400'
						target='_blank'
						rel='noopener noreferrer'
						style={{
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							textDecoration: "none",
						}}
					>
						<Button
							variant='outlined'
							color='primary'
							sx={{ border: "1px solid #fff", borderRadius: 3, fontWeight: "bold", color: "#888", borderColor: "#aaa", width: 280, mx: "auto", mt: 1, mb: 5, background: "#fff" }}
						>
							Ver en el Mapa <MapIcon sx={{ ml: 1, width: 18, height: 18, mt: -0.3 }} />
						</Button>
					</Link>
				</Stack>
			</motion.div>
		</Box>
	);
};

export default Seccion4Mob;
