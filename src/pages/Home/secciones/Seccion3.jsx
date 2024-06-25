import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import image from "/images/eventos/eventos1.png"; // Asegúrate de ajustar la ruta a tu imagen

const Seccion3 = () => {
	const horarios = [
		{ dia: "Domingo", descripcion: "Reunión general", hora: "11:00 AM" },
		{ dia: "Domingo", descripcion: "Teens", hora: "1:00 PM" },
		{ dia: "Sábado", descripcion: "Jóvenes", hora: "5:00 PM" },
	];

	return (
		<Box sx={{ flexGrow: 1, p: 2, maxWidth: 1200, m: "auto" }}>
			<Grid container spacing={2} sx={{ height: "100%" }}>
				<Grid item xs={12} md={4}>
					<Box
						sx={{
							height: "100%",
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							justifyContent: "center",
							textAlign: "center",
						}}
					>
						<Typography sx={{ mb: 5 }} variant='h4' component='div' gutterBottom>
							Horarios
						</Typography>
						{horarios.map((horario, index) => (
							<Box key={index} sx={{ mb: 2 }}>
								<Typography variant='h6' component='div'>
									{horario.dia}
								</Typography>
								<Typography variant='body1' color='text.secondary'>
									{horario.descripcion}: {horario.hora}
								</Typography>
							</Box>
						))}
					</Box>
				</Grid>
				<Grid item xs={12} md={8}>
					<Box
						component='img'
						sx={{
							width: "100%",
							height: "100%",
							objectFit: "cover",
							borderRadius: 2,
							boxShadow: 3,
						}}
						alt='Imagen de misas'
						src={image}
					/>
				</Grid>
			</Grid>
		</Box>
	);
};

export default Seccion3;
