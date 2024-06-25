import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Button, CardActionArea, CardActions } from "@mui/material";

export default function CardEventoProximo({ imagen }) {
	return (
		<Card sx={{ borderRadius: 3, m: 0.5, transition: "transform 0.3s ease-in-out", "&:hover": { transform: "scale(1.02)" } }}>
			<CardActionArea>
				<CardMedia component='img' height='150' image={imagen} alt='Evento' />
				<CardContent>
					<Typography gutterBottom variant='h5' component='div' sx={{ mt: -1 }}>
						Título del Evento
					</Typography>
					<Typography variant='body2' color='text.secondary' height={40} sx={{ overflowY: "hidden" }}>
						Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica
					</Typography>
				</CardContent>
				<CardActions sx={{ justifyContent: "center" }}>
					{" "}
					{/* Añadido para centrar horizontalmente */}
					<Button variant='outlined' sx={{ width: "93%", mb: 1, mt: -1.5, borderRadius: 3 }}>
						Más información
					</Button>
				</CardActions>
			</CardActionArea>
		</Card>
	);
}
