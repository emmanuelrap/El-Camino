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
			{/* <Box
				position='absolute'
				top='50%'
				left='50%'
				transform='translate(-50%, -50%)'
				textAlign='center'
				sx={{
					color: "white",
					backgroundColor: "rgba(0, 0, 0, 0.6)",
					padding: 2,
					borderRadius: 1,
					zIndex: 2,
				}}
			>
				<Typography variant='h2' component='h1' sx={{ fontWeight: "bold" }}>
					CONOCE LA HISTORIA
				</Typography>
				<Typography sx={{ letterSpacing: 5 }} variant='h5'>
					Iglesia - El Camino
				</Typography>
			</Box> */}
		</Box>
	);
};

export default Encabezado;
