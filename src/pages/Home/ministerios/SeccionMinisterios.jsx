import React from "react";
import { Grid, Stack, Typography, Card, CardMedia } from "@mui/material";

const SeccionMinisterios = () => {
	const ministerios = [
		{ imagen: "/images/eventos/eventos1.png", nombre: "Ministerio 1", descripcion: "Descripción del Ministerio 1" },
		{ imagen: "/images/eventos/eventos2.png", nombre: "Ministerio 2", descripcion: "Descripción del Ministerio 2" },
		{ imagen: "/images/eventos/eventos3.png", nombre: "Ministerio 3", descripcion: "Descripción del Ministerio 3" },
		{ imagen: "/images/eventos/eventos1.png", nombre: "Ministerio 4", descripcion: "Descripción del Ministerio 4" },
		{ imagen: "/images/eventos/eventos2.png", nombre: "Ministerio 5", descripcion: "Descripción del Ministerio 5" },
		{ imagen: "/images/eventos/eventos3.png", nombre: "Ministerio 6", descripcion: "Descripción del Ministerio 6" },
	];

	return (
		<Grid
			container
			spacing={1}
			sx={{ minHeight: "100vh" }} // Ajusta la altura mínima de la rejilla para ocupar toda la altura de la pantalla
		>
			<Grid item xs={4} sx={{ mt: 10 }}>
				<Stack direction='column' sx={{ mx: 1, pr: 2, borderRight: 2 }}>
					<Typography variant='h5' component='h4' sx={{ mb: 2 }}>
						Título
					</Typography>
					<Typography variant='body1' component='p' sx={{ mb: 4 }}>
						En la Iglesia El Camino, nuestros ministerios son la piedra angular de nuestra comunidad. Cada ministerio está diseñado para servir a diferentes necesidades y grupos dentro de nuestra
						iglesia y comunidad en general. Desde el ministerio de jóvenes hasta el ministerio de alcance comunitario, hay un lugar para ti.
					</Typography>
					<Typography variant='body1' component='p' sx={{ mb: 4 }}>
						Te invitamos a explorar nuestros ministerios y unirte a nosotros en nuestro viaje de fe, servicio y comunidad. Cada ministerio ofrece oportunidades únicas para crecer espiritualmente y
						servir a otros.
					</Typography>
				</Stack>
			</Grid>
			<Grid item xs={8} sx={{ mt: 5 }}>
				<Grid container spacing={2} justifyContent='center'>
					{ministerios.map((ministerio, index) => (
						<Grid item key={index} sx={{ transition: "transform 0.3s ease-in-out", "&:hover": { transform: "scale(1.05)" } }}>
							<Card sx={{ position: "relative", maxWidth: 250, borderRadius: 3 }}>
								<CardMedia component='img' height='200' image={ministerio.imagen} alt={ministerio.nombre} />
								<Typography
									variant='subtitle1'
									component='div'
									sx={{
										position: "absolute",
										top: "50%",
										left: "50%",
										transform: "translate(-50%, -50%)",
										color: "#fff",
										backgroundColor: "rgba(0, 0, 0, 0.6)",
										padding: "8px",
										borderRadius: "4px",
									}}
								>
									{ministerio.nombre}
								</Typography>
							</Card>
						</Grid>
					))}
				</Grid>
			</Grid>
		</Grid>
	);
};

export default SeccionMinisterios;
