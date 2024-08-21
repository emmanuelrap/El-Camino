import { Box, Stack, Typography, Paper, Grid } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Encabezado from "./components/EncabezadoGruposCasa";
import { scrollToTop } from "../../utils/screen";
import usePersonalization from "../../hooks/usePersonalization";
import { useAppContext } from "../../context/AppProvider";

const GruposCasa = () => {
	const { handleLoadPage } = useAppContext();
	const { personalizacion, setReload } = usePersonalization("GRUPOS");
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.1,
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.1,
	});
	const [ref3, inView3] = useInView({
		triggerOnce: false,
		threshold: 0.1,
	});

	const textVariants = {
		hidden: { opacity: 0, y: 25 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	const textVariants2 = {
		hidden: { opacity: 0, y: 80 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	useEffect(() => {
		handleLoadPage();
		scrollToTop();
	}, []);

	return (
		<Box
			sx={{
				overflow: "hidden",
				position: "relative",
				background: "white",
				zIndex: 1,
				color: "#555",
			}}
		>
			<Encabezado personalizacion={personalizacion} />
			<Box sx={{ maxWidth: 1100, m: "auto", mt: 5 }}>
				<Stack spacing={10}>
					{/* Seccion 1 */}
					<Box
						sx={{
							width: "100%",
							height: "120vh",
							objectFit: "cover",
							background: "#fff",
							backgroundSize: "cover",
							backgroundPosition: "left",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							color: "#555",
							mt: -2,
							zIndex: 3,
						}}
					>
						<Grid container spacing={2} alignItems='center'>
							<Grid item xs={1} />
							<Grid item xs={4}>
								<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
									<Typography variant='h4' align='center' textAlign={"center"}>
										<strong>{personalizacion?.texto1}</strong>
									</Typography>
									<br />
								</motion.div>
								<motion.div ref={ref1} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
									<Typography variant='body1' align='center' textAlign={"justify"}>
										{personalizacion?.texto2}
									</Typography>
								</motion.div>
							</Grid>
							<Grid item xs={1} sx={{ borderRight: 1, borderColor: "#bbb", height: 250 }} />
							<Grid item xs={1} />
							<Grid item xs={4}>
								<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
									<Typography variant='h4' align='center' textAlign={"center"}>
										<strong>{personalizacion?.texto3}</strong>
									</Typography>{" "}
								</motion.div>
								<br />
								<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
									<Typography variant='body1' align='center' textAlign={"justify"}>
										{personalizacion?.texto4}
									</Typography>
								</motion.div>
							</Grid>
							<Grid item xs={3} />
							<Grid item xs={6} sx={{ mt: 5 }}>
								<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
									<Typography variant='h4' align='center' textAlign={"center"}>
										<strong>{personalizacion?.texto5}</strong>
									</Typography>{" "}
									<br />
								</motion.div>
								<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants2}>
									<Typography variant='body1' align='center' textAlign={"justify"}>
										{personalizacion?.texto6}
									</Typography>
								</motion.div>
							</Grid>
						</Grid>
					</Box>

					{/* MAPA */}
				</Stack>
			</Box>
			<Box sx={{ width: "100%", height: 600, pb: 8 }}>
				<iframe src='https://www.google.com/maps/d/embed?mid=1LuIppjjcTyJJyeX1YT0qC3zgrjzSyBuU' width='100%' height='100%' allowFullScreen='' loading='lazy'></iframe>
			</Box>
		</Box>
	);
};

export default GruposCasa;
