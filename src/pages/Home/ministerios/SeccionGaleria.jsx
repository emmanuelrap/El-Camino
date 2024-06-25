import React, { useState, useEffect } from "react";
import { Grid, Card, CardMedia, Typography } from "@mui/material";

const albums = [
	{
		imagen: "/images/galeria/galeria1.png",
		nombre: "Album 1",
		descripcion: "Descripción de Ana Pérez.",
		fecha: "2024-06-19",
	},
	{
		imagen: "/images/galeria/galeria2.png",
		nombre: "Album 2",
		descripcion: "Descripción de Carlos Gómez.",
		fecha: "2024-06-18",
	},
	{
		imagen: "/images/galeria/galeria3.png",
		nombre: "Album 3",
		descripcion: "Descripción de María Rodríguez.",
		fecha: "2024-06-17",
	},
	{
		imagen: "/images/galeria/galeria4.png",
		nombre: "Album 4",
		descripcion: "Descripción de Juan Martínez.",
		fecha: "2024-06-16",
	},
	{
		imagen: "/images/galeria/galeria5.png",
		nombre: "Album 5",
		descripcion: "Descripción del Ministerio 1.",
		fecha: "2024-06-15",
	},
	{
		imagen: "/images/galeria/galeria1.png",
		nombre: "Album 6",
		descripcion: "Descripción del Ministerio 2.",
		fecha: "2024-06-14",
	},
	{
		imagen: "/images/galeria/galeria2.png",
		nombre: "Album 7",
		descripcion: "Descripción del Ministerio 3.",
		fecha: "2024-06-13",
	},
	{
		imagen: "/images/galeria/galeria3.png",
		nombre: "Album 8",
		descripcion: "Descripción del Ministerio 4.",
		fecha: "2024-06-12",
	},
	{
		imagen: "/images/galeria/galeria4.png",
		nombre: "Album 9",
		descripcion: "Descripción del Ministerio 5.",
		fecha: "2024-06-11",
	},
	{
		imagen: "/images/galeria/galeria5.png",
		nombre: "Album 10",
		descripcion: "Descripción del Ministerio 6.",
		fecha: "2024-06-10",
	},
];

const SeccionGaleria = () => {
	const [itemSelected, setItemSelected] = useState(null);
	const [currentIndex, setCurrentIndex] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentIndex((prevIndex) => (prevIndex + 1) % albums.length);
		}, 5000);

		return () => clearInterval(interval);
	}, []);

	useEffect(() => {
		setItemSelected(albums[currentIndex]);
	}, [currentIndex]);

	const handleMouseOver = (index) => {
		setItemSelected(albums[index]);
	};

	return (
		<Grid container spacing={1} sx={{ minHeight: "100vh" }}>
			<Grid item xs={12} sx={{ mt: 2 }}>
				<Grid container spacing={2.5}>
					{albums.slice(0, 10).map((persona, index) => (
						<Grid item key={index} sx={{ transition: "transform 0.3s ease-in-out", "&:hover": { transform: "scale(1.05)" } }}>
							<Card sx={{ position: "relative", width: 220, borderRadius: 3 }}>
								<CardMedia component='img' height='220' image={persona.imagen} alt={persona.nombre} />
								<Typography
									variant='subtitle1'
									component='div'
									sx={{
										width: 200,
										position: "absolute",
										top: "90%",
										left: "50%",
										transform: "translate(-50%, -50%)",
										color: "#fff",
										//backgroundColor: "rgba(0, 0, 0, 0.2)",
										padding: "6px",
										borderRadius: "4px",
									}}
								>
									{persona.nombre}
								</Typography>
							</Card>
						</Grid>
					))}
				</Grid>
			</Grid>
		</Grid>
	);
};

export default SeccionGaleria;
