import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

const Mensajes = () => {
	return (
		<Grid container spacing={1} justifyContent='center' alignItems='center' height={"100vh"} sx={{ pt: 5 }}>
			<Grid item xs={8} maxWidth={1200} sx={{ textAlign: "center" }}>
				<Box
					component='iframe'
					src='https://www.youtube.com/embed/dQw4w9WgXcQ'
					sx={{
						width: "100%",
						height: "500px",
						maxWidth: "800px",
						borderRadius: "12px",
						boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
					}}
					allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
					allowFullScreen
				/>
			</Grid>
			<Grid item xs={4} sx={{ textAlign: "center" }}>
				<Typography variant='h5'>
					<a href='https://www.youtube.com/channel/UCB-MSuDf86bjcxyVGxPhgPg' color='primary' target='_blank'>
						Ver todos los mensajes
					</a>
				</Typography>
			</Grid>
		</Grid>
	);
};

export default Mensajes;
