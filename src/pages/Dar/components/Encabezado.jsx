import { Box, Typography } from "@mui/material";
import React from "react";

const Encabezado = () => {
	return (
		<Box position='relative' width='100%' height='100vh' overflow='hidden'>
			<img src='/images/dar/dar.jpg' style={{ width: "100%", height: "100%", objectFit: "cover" }} alt='Nosotros' />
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
		</Box>
	);
};

export default Encabezado;
