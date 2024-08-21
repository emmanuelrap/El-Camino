import { Box, Stack, Typography, Grid } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Encabezado from "./components/EncabezadoGruposCasa";
import { scrollToTop } from "../../utils/screen";
import usePersonalization from "../../hooks/usePersonalization";
import { useAppContext } from "../../context/AppProvider";

const GruposCasaMob = () => {
	const { handleLoadPage } = useAppContext();
	const { personalizacion, setReload } = usePersonalization("GRUPOS");
	const [ref1, inView1] = useInView({ triggerOnce: false, threshold: 0.1 });
	const [ref2, inView2] = useInView({ triggerOnce: false, threshold: 0.1 });
	const [ref3, inView3] = useInView({ triggerOnce: false, threshold: 0.1 });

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
			<Encabezado personalizacion={personalizacion} isInDesktop={false} />
			<Stack spacing={6} mt={4} sx={{ padding: 2 }}>
				{/* Sección 1 */}
				<Box
					sx={{
						width: "100%",
						background: "#fff",
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						justifyContent: "center",
						color: "#555",
					}}
				>
					{/* Texto 1 */}
					<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
						<Typography variant='h5' align='center'>
							<strong>{personalizacion?.texto1}</strong>
						</Typography>
					</motion.div>
					<br />
					{/* Texto 2 */}
					<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
						<Typography variant='body1' align='center'>
							{personalizacion?.texto2}
						</Typography>
					</motion.div>
					<br />
					<br />
					{/* Texto 3 */}
					<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
						<Typography variant='h5' align='center'>
							<strong>{personalizacion?.texto3}</strong>
						</Typography>
					</motion.div>
					<br />
					{/* Texto 4 */}
					<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants2}>
						<Typography variant='body1' align='center'>
							{personalizacion?.texto4}
						</Typography>
					</motion.div>
				</Box>

				{/* Texto 5 y 6 */}
				<Box sx={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
					<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
						<Typography variant='h5' align='center'>
							<strong>{personalizacion?.texto5}</strong>
						</Typography>
					</motion.div>
					<br />
					<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants2}>
						<Typography variant='body1' align='center'>
							{personalizacion?.texto6}
						</Typography>
					</motion.div>
				</Box>
			</Stack>

			{/* MAPA */}
			<Box sx={{ width: "100%", height: "60vh", mt: 4 }}>
				<iframe src='https://www.google.com/maps/d/embed?mid=1LuIppjjcTyJJyeX1YT0qC3zgrjzSyBuU' width='100%' height='100%' allowFullScreen='' loading='lazy' style={{ border: 0 }}></iframe>
			</Box>
		</Box>
	);
};

export default GruposCasaMob;
