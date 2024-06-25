import { Avatar, Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";

const Matrimonios = () => {
	return (
		<Box sx={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)" }}>
			<img src='/images/eventos/eventos2.png' style={{ width: "100%", height: "100vh" }} />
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

			<Box
				sx={{
					width: "100%",
					height: "100vh",
					//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9wQPPUq1RzLJvGtOmGAvtamfKWgyjS1awaQ&s')`,
					backgroundColor: "#555",
					backgroundSize: "cover",
					backgroundPosition: "right",

					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					mt: -20,
					clipPath: "polygon(0 0, 100% 20%, 100% 100%, 0 100%)",
				}}
			>
				<Grid container sx={{ height: "100vh" }}>
					<Grid xs={1} />
					<Grid container xs={6} alignItems='center' justifyContent='center'>
						<Box>
							<Typography variant='h4' sx={{ textAlign: "center", color: "white", fontWeight: "bold" }}>
								TITULO
							</Typography>

							<Typography variant='h6' sx={{ mt: 3, color: "white", fontWeight: "bold", textAlign: "center" }}>
								Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
								texto texto texto texto texto
							</Typography>

							<Typography variant='h6' sx={{ mt: 3, color: "white", fontWeight: "bold", textAlign: "center", mt: 15 }}>
								Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
								texto texto texto texto texto
							</Typography>
						</Box>
					</Grid>

					<Grid container xs={5} alignItems='center' justifyContent='center'>
						<Typography variant='h1' sx={{ textAlign: "center", color: "white", fontWeight: "bold" }}>
							HOME
						</Typography>
					</Grid>
				</Grid>
			</Box>
			<Grid container sx={{ backgroundColor: "#5555a5", height: "100vh" }}>
				<Grid xs={1} />
				<Grid container xs={4} alignItems='center' justifyContent='center'>
					<Box sx={{ width: "100%" }}>
						<Typography variant='h2' sx={{ textAlign: "center", color: "white", fontWeight: "bold" }}>
							BODAS
						</Typography>

						<Box sx={{ mt: 5, backgroundColor: "#7777c7", p: 15, textAlign: "center", color: "white", fontWeight: "bold" }}>
							<Typography variant='h6'>FECHAS</Typography>
						</Box>
					</Box>
				</Grid>

				<Grid container xs={7} alignItems='center' justifyContent='center'>
					<Avatar src='https://elolivar.es/olivar-content/uploads/2023/04/oficiante-de-bodas.png' sx={{ width: "80%", height: "90%", borderRadius: 100 }} />
				</Grid>
			</Grid>
		</Box>
	);
};

export default Matrimonios;
