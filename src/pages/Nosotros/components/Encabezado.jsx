import { Box, Typography } from "@mui/material";
import React from "react";

const Encabezado = () => {
	return (
		<Box position='relative'>
			<img src='/images/nosotros/nosotros.jpg' style={{ height: "100vh" }} alt='Nosotros' />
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
				top='70%'
				left='40%'
				transform='translate(-50%, -50%)'
				textAlign='center'
				sx={{
					color: "white",
					backgroundColor: "rgba(0, 0, 0, 0.6)",
					padding: 1,
					borderRadius: 1,
					zIndex: 2,
				}}
			>
				<Typography variant='h2' component='h1' sx={{ fontWeight: "bold" }}>
					CONOCE LA HISTORIA
				</Typography>
				<Typography sx={{ letterSpacing: 5 }} variant='h5'>
					Ministerios - El Camino
				</Typography>
			</Box>
		</Box>
	);
};

export default Encabezado;
