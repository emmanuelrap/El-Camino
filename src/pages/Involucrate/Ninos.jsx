import { Avatar, Box, Grid, Typography } from "@mui/material";
import React from "react";

const Ninos = () => {
	return (
		<Box>
			<img src='/images/involucrate/ninos.jpg' style={{ width: "100%", height: "100vh" }} />
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='20%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0))",
					zIndex: 1,
				}}
			/>

			{/* Contenido con texto */}
			<Box sx={{ position: "absolute", bottom: 50, left: 80, color: "#fff", zIndex: 2 }}>
				<Typography>BIENVENIDO A </Typography>
				<Typography variant='h2'>KINGDOM</Typography>
			</Box>

			{/* -------- LOGO y TEXTO ----------*/}
			<Grid container spacing={2} alignItems='center' sx={{ py: 10, backgroundColor: "#5555a5", color: "#FFF" }}>
				<Grid item xs={1}></Grid>
				<Grid item xs={4}>
					<img src='/icons/icono2.png' height={200} width={"auto"} style={{ display: "block", marginLeft: "auto", marginRight: "auto" }} />
				</Grid>
				<Grid item xs={1}></Grid>
				<Grid item xs={5}>
					<Typography variant='body1' align='center' textAlign={"justify"}>
						¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
						maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
					</Typography>
					<br />
					<Typography variant='h4' align='center' textAlign={"center"}>
						¡Te esperamos!
					</Typography>
				</Grid>
			</Grid>

			{/*-------- 2 Columnas --------*/}
			<Grid container spacing={2} alignItems='center' sx={{ py: 15 }}>
				<Grid item xs={1} />
				<Grid item xs={4}>
					<Typography variant='h4' align='center' textAlign={"center"}>
						Texto
					</Typography>
					<br />
					<Typography variant='body1' align='center' textAlign={"justify"}>
						¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
						maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
					</Typography>
				</Grid>
				<Grid item xs={1} sx={{ borderRight: 2, borderColor: "#333", height: 200 }} />
				<Grid item xs={1} />
				<Grid item xs={4}>
					<Typography variant='h4' align='center' textAlign={"center"}>
						Texto
					</Typography>{" "}
					<br />
					<Typography variant='body1' align='center' textAlign={"justify"}>
						¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
						maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
					</Typography>
				</Grid>
			</Grid>

			{/* ------ Devocional ------- */}
			<Grid container spacing={2} alignItems='center' sx={{ py: 15, backgroundColor: "#5555a5", color: "#FFF" }}>
				<Grid item xs={2} />
				<Grid item xs={4}>
					<Typography variant='h4' align='center' textAlign={"center"}>
						Devocional
					</Typography>
					<br />
					<Typography variant='body1' align='center' textAlign={"justify"}>
						¡Hola niños! En la iglesia cristiana aprendemos muchas cosas increíbles sobre Jesús y su amor por nosotros. Es como un lugar mágico donde podemos cantar, jugar y aprender historias
						maravillosas de la Biblia. Ven y diviértete con nosotros en la iglesia.
					</Typography>
				</Grid>

				<Grid item xs={1} />
				<Grid item xs={3}>
					<Avatar src='/images/involucrate/biblia.png' sx={{ width: 300, height: 300, borderRadius: 10 }} />
				</Grid>
			</Grid>
		</Box>
	);
};

export default Ninos;
