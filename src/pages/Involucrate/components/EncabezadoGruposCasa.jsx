import { Box, Typography } from "@mui/material";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const EncabezadoGruposCasa = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});

	const textVariants = {
		hidden: { opacity: 0, y: 50 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	return (
		<Box position='relative'>
			<img
				src='https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fgrupos%2Fgrupos_casa_3.png?alt=media&token=796bf928-1af1-45f7-990f-e2f263e00343'
				style={{ height: "100vh", width: "100%" }}
				alt='Nosotros'
			/>
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='20%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0))",
					zIndex: 1,
				}}
			/>
		</Box>
	);
};

export default EncabezadoGruposCasa;
