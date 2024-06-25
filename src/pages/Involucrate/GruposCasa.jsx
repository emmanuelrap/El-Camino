import { Avatar, Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";
import MapContainer from "../../components/containers/MapContainer";

const GruposCasa = () => {
	return (
		<Box sx={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)" }}>
			<img src='/images/eventos/eventos3.png' style={{ width: "100%", height: "100vh" }} />
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='150%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0))",
					zIndex: 1,
				}}
			/>
			{/* texto */}
			<Box
				sx={{
					position: "absolute",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
					color: "#fff",
					zIndex: 2,
				}}
			>
				<Typography sx={{ maxWidth: 500 }}>
					Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
					texto texto
				</Typography>
			</Box>
			{/* texto */}

			<Box
				sx={{
					width: "100%",
					height: "100vh",
					backgroundColor: "#5555e5 ",
					//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9wQPPUq1RzLJvGtOmGAvtamfKWgyjS1awaQ&s')`,
					backgroundSize: "cover",
					backgroundPosition: "left",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					color: "#FFF",
				}}
			>
				{/*-------- 2 Columnas --------*/}
				<Grid container spacing={2} alignItems='center'>
					<Grid item xs={1} />
					<Grid item xs={4}>
						<Typography variant='h4' align='center' textAlign={"center"}>
							¿Qué son?
						</Typography>
						<br />
						<Typography variant='body1' align='center' textAlign={"justify"}>
							¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
							maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
						</Typography>
					</Grid>
					<Grid item xs={1} sx={{ borderRight: 2, borderColor: "#333", height: 250 }} />
					<Grid item xs={1} />
					<Grid item xs={4}>
						<Typography variant='h4' align='center' textAlign={"center"}>
							¿Por qué?
						</Typography>{" "}
						<br />
						<Typography variant='body1' align='center' textAlign={"justify"}>
							¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
							maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
						</Typography>
					</Grid>
					<Grid item xs={3} />
					<Grid item xs={6} sx={{ mt: 5 }}>
						<Typography variant='h4' align='center' textAlign={"center"}>
							SEPES
						</Typography>{" "}
						<br />
						<Typography variant='body1' align='center' textAlign={"justify"}>
							¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
							maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
						</Typography>
					</Grid>
				</Grid>
			</Box>
			{/*-------- MAPA--------*/}
			<Box border={1} borderColor='#E2b753' sx={{ height: { xs: "50vh", sm: "75vh" }, m: 2 }}>
				<MapContainer lat={parseFloat("19.3526324")} lng={parseFloat("-99.0570639")} height='100%' width='100%' />
			</Box>
		</Box>
	);
};

export default GruposCasa;
