import { Box } from "@mui/material";
import React from "react";
import { useInView } from "react-intersection-observer";

const EncabezadoGruposCasa = ({ personalizacion, isInDesktop = true }) => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});

	return (
		<Box position='relative'>
			<img
				src={personalizacion?.imagen1}
				style={{
					height: isInDesktop ? "130vh" : "40vh",
					width: "100%",
					objectFit: "cover", // Ajusta el zoom y mantiene la imagen cubriendo el contenedor
					objectPosition: "center", // Enfoca en la parte superior
				}}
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
