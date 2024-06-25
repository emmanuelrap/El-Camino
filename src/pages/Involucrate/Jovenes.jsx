import { Avatar, Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";

const Jovenes = () => {
	return (
		<Box>
			<img src='/images/involucrate/jovenes.jpg' style={{ width: "100%", height: "100vh" }} />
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
			<Box>
				<Box
					sx={{
						width: "100%",
						height: "100vh",
						backgroundColor: "#555",
						//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9wQPPUq1RzLJvGtOmGAvtamfKWgyjS1awaQ&s')`,
						backgroundSize: "cover",
						backgroundPosition: "left",

						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						clipPath: "polygon(100% 10%0%, 100% 0, 100% 100%, 0 100%)",
						mb: -20,
					}}
				>
					<Stack direction={"column"}>
						<Typography variant='h2' sx={{ color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)" }}>
							WELCOME
						</Typography>

						<Typography variant='h1' sx={{ color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", textAlign: "center" }}>
							GPS !
						</Typography>
					</Stack>
				</Box>
				<Box
					sx={{
						width: "100%",
						height: "120vh",
						//backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ZNV42QVRSFomO9_c4pe9ZOTuz86m9B85lA&s')`,
						backgroundColor: "#346524",
						backgroundSize: "cover",
						backgroundPosition: "left",

						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						clipPath: "polygon(0 20%, 100% 0, 100% 100%, 0 100%)",
						zIndex: 999,
					}}
				>
					<Grid container>
						<Grid xs={7}></Grid>
						<Grid xs={4}>
							<Typography variant='h3' sx={{ textAlign: "center", color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)" }}>
								TEEN
							</Typography>

							<Typography variant='h5' sx={{ mt: 3, color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", textAlign: "center" }}>
								Los jóvenes son los hijos de aquellos que fueron adolescentes entre 1960 y 1970 y que en su tiempo habían hecho la elección de no transmitir siempre aquello que ellos mismos habían
								recibido en su educación.
							</Typography>
						</Grid>
					</Grid>
				</Box>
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
					<Grid container>
						<Grid xs={1}></Grid>
						<Grid xs={4}>
							<Typography variant='h3' sx={{ textAlign: "center", color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)" }}>
								TEEN
							</Typography>

							<Typography variant='h5' sx={{ mt: 3, color: "white", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", textAlign: "center" }}>
								Los jóvenes son los hijos de aquellos que fueron adolescentes entre 1960 y 1970 y que en su tiempo habían hecho la elección de no transmitir siempre aquello que ellos mismos habían
								recibido en su educación.
							</Typography>
						</Grid>
					</Grid>
				</Box>
			</Box>
		</Box>
	);
};

export default Jovenes;
