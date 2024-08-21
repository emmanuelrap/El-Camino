import { Box, Typography } from "@mui/material";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const EncabezadoFormacion = ({ personalizacion, isInDesktop = true }) => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});

	const textVariants = {
		hidden: { opacity: 0, y: 25 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	return (
		<Box position='relative'>
			<img src={personalizacion?.imagen1} style={{ height: isInDesktop ? "120vh" : "40vh", width: "100%", objectFit: "cover" }} alt='Nosotros' />
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='100%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0))",
					zIndex: 1,
				}}
			/>

			<Box
				position='absolute'
				bottom='14%'
				right='4%'
				transform='translate(-50%, -50%)'
				textAlign='center'
				sx={{
					color: "white",
					backgroundColor: "rgba(0, 0, 0, 0.6)",
					padding: 1,
					borderRadius: 4,
					zIndex: 2,
				}}
			>
				{" "}
				<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
					<Typography variant='h2' component='h1' sx={{ fontWeight: "bold", color: "#eee", fontSize: isInDesktop ? "3rem" : "1.5rem" }}>
						{personalizacion?.texto1}
					</Typography>
					<Typography sx={{ letterSpacing: 5 }} variant='h5'>
						{personalizacion?.texto2}
					</Typography>{" "}
				</motion.div>
			</Box>
		</Box>
	);
};

export default EncabezadoFormacion;
