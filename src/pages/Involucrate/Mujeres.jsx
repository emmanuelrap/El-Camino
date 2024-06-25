import { Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";

const Mujeres = () => {
	return (
		<Box sx={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)" }}>
			<img
				src='https://statics-cuidateplus.marca.com/cms/styles/natural/azblob/2024-03/mujer-enfermedades.jpg.webp?itok=QM_sLbZk'
				style={{ width: "100%", height: "100vh", transform: "scaleX(-1)" }}
			/>
			<Box
				sx={{
					width: "100%",
					height: "100vh",
					//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ZNV42QVRSFomO9_c4pe9ZOTuz86m9B85lA&s')`,
					backgroundColor: "#5555a5",
					backgroundSize: "cover",
					backgroundPosition: "left",
					display: "flex",
					alignItems: "center",
					clipPath: "polygon(30% 100%, 100% 0, 100% 100%, 0 100%)",
					mt: "-101vh",
					zIndex: 1,
				}}
			>
				<Grid container sx={{ mt: 20, ml: -2 }}>
					<Grid xs={8}></Grid>
					<Grid xs={4}>
						<Typography variant='h3' sx={{ textAlign: "center", color: "white", fontWeight: "bold", ml: 15 }}>
							¿Por qué para
						</Typography>
						<Typography variant='h3' sx={{ textAlign: "center", color: "white", fontWeight: "bold", ml: 8 }}>
							Jesus las mujeres son importantes?
						</Typography>
					</Grid>
					<Grid xs={6}></Grid>
					<Grid xs={6} sx={{ mt: 8 }}>
						<Typography variant='h6' sx={{ textAlign: "center", color: "white", fontWeight: "bold", ml: 8 }}>
							Texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto texto
							texto
						</Typography>
					</Grid>
				</Grid>
			</Box>

			<Box
				sx={{
					width: "100%",

					//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ZNV42QVRSFomO9_c4pe9ZOTuz86m9B85lA&s')`,
					backgroundColor: "#55aaa5",
					backgroundSize: "cover",
					backgroundPosition: "left",
					pb: 10,
					mt: -2,
					zIndex: 1,
				}}
			>
				<Grid container>
					<Grid xs={12}>
						<Typography variant='h3' sx={{ textAlign: "center", pt: 10 }}>
							SEDES
						</Typography>
					</Grid>
					<Grid xs={1}></Grid>
					<Grid xs={4.5}>
						<Box sx={{ mt: 4, backgroundColor: "#7777c7", p: 15, textAlign: "center", color: "white", fontWeight: "bold" }}>
							<Typography variant='h6'>Sede 1</Typography>
						</Box>
					</Grid>
					<Grid xs={1}></Grid>
					<Grid xs={4.5}>
						<Box sx={{ mt: 4, backgroundColor: "#7777c7", p: 15, textAlign: "center", color: "white", fontWeight: "bold" }}>
							<Typography variant='h6'>Sede 1</Typography>
						</Box>
					</Grid>
					<Grid xs={1}></Grid> <Grid xs={1}></Grid>
					<Grid xs={4.5}>
						<Box sx={{ mt: 4, backgroundColor: "#7777c7", p: 15, textAlign: "center", color: "white", fontWeight: "bold" }}>
							<Typography variant='h6'>Sede 1</Typography>
						</Box>
					</Grid>
					<Grid xs={1}></Grid>
					<Grid xs={4.5}>
						<Box sx={{ mt: 4, backgroundColor: "#7777c7", p: 15, textAlign: "center", color: "white", fontWeight: "bold" }}>
							<Typography variant='h6'>Sede 1</Typography>
						</Box>
					</Grid>
					<Grid xs={1}></Grid>
				</Grid>
			</Box>
		</Box>
	);
};

export default Mujeres;
