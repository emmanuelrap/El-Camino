import React, { useState, useEffect } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import ChurchIcon from "@mui/icons-material/Church"; // Ajusta la ruta de tu ícono de iglesia según corresponda
import { Link } from "react-router-dom";

const imagesToPreload = [
	"https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fcedes%2Fsede_iztapalapa.jpg?alt=media&token=122ed40a-5946-47ed-9f75-8580c7218230",
	"https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fcedes%2Fsede_los_reyes.jpg?alt=media&token=06fb11d5-2059-4fc4-830f-84827a4397bd",
];

const preloadImages = (images) => {
	return Promise.all(
		images.map(
			(image) =>
				new Promise((resolve) => {
					const img = new Image();
					img.src = image;
					img.onload = resolve;
					img.onerror = resolve;
				})
		)
	);
};

const Seccion4 = () => {
	const [imagenFondo, setImagenFondo] = useState(
		"https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fcedes%2Fsede_iztapalapa.jpg?alt=media&token=122ed40a-5946-47ed-9f75-8580c7218230"
	);
	const [hoveredItem, setHoveredItem] = useState(null);

	useEffect(() => {
		preloadImages(imagesToPreload).then(() => {
			console.log("All images preloaded");
		});
	}, []);

	const styles = {
		container: {
			backgroundImage: `url(${imagenFondo})`,
			backgroundSize: "cover",
			backgroundPosition: "center",
			width: "100%",
			height: "600px",
			display: "grid",
			gridTemplateColumns: "1fr 1fr",
			gap: "10px",
			padding: "10px",
			transition: "background-image 0.3s ease-out",
			clipPath: "polygon(0 10%, 100% 0, 100% 100%, 0 100%)",
			position: "relative",
		},
		overlayImage: {
			position: "absolute",
			top: 0,
			left: 0,
			width: "100%",
			height: "100%",
			backgroundColor: "rgba(0, 0, 0, 0.0)",
			zIndex: 1,
			pointerEvents: "none",
		},
		text: {
			fontWeight: "bold",
			color: "white",
			fontSize: "24px",
			position: "absolute",
			bottom: "10px",
			width: "100%",
			textAlign: "center",
			transition: "all 0.3s ease",
			zIndex: 2,
		},
		newText: {
			color: "white",
			fontSize: "18px",
			position: "absolute",
			bottom: "-10px",
			width: "100%",
			textAlign: "center",
			opacity: 0,
			transition: "all 0.3s ease",
			zIndex: 2,
		},
		button: {
			position: "absolute",
			bottom: "0px",
			opacity: 0,
			transition: "all 0.3s ease",
			zIndex: 2,
			border: "1px solid #fff", // color del borde
			borderRadius: 3,
			fontWeight: "bold",
			color: "#fff", // Color del texto blanco
			width: "200px",
			"&:hover": {
				backgroundColor: "rgba(0, 0, 0, 0.8)", // Color de fondo al pasar el mouse
			},
		},
		gridItem: {
			position: "relative",
			display: "flex",
			alignItems: "flex-end",
			justifyContent: "center",
			borderLeft: 1,
			borderColor: "#CCC",
			height: "100%",
		},
	};

	const handleMouseEnter = (index, image) => {
		setHoveredItem(index);
		setImagenFondo(image);
	};

	const handleMouseLeave = () => {
		setHoveredItem(null);
	};

	return (
		<div style={styles.container}>
			<Box sx={styles.overlayImage} />
			{[
				{
					text: "IZTAPALAPA, CDMX",
					image: "https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fcedes%2Fsede_iztapalapa.jpg?alt=media&token=122ed40a-5946-47ed-9f75-8580c7218230",
					direccion: "Campaña del Ébano 1817, U.H. Vicente Guerrero, Iztapalapa, 09200 Ciudad de México, CDMX",
					ubicacion: "https://maps.google.com/?q=Campaña+del+Ébano+1817,+U.H.+Vicente+Guerrero,+Iztapalapa,+09200+Ciudad+de+México,+CDMX",
				},
				{
					text: "LOS REYES, ESTADO DE MÉXICO",
					image: "https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fcedes%2Fsede_los_reyes.jpg?alt=media&token=06fb11d5-2059-4fc4-830f-84827a4397bd",
					direccion: "Avenida Puebla 32, Cp 56400 Los Reyes Acaquilpan, Estado de México, Mexico, 56400",
					ubicacion: "https://maps.google.com/?q=Avenida+Puebla+32,+Cp+56400+Los+Reyes+Acaquilpan,+Estado+de+México,+Mexico,+56400",
				},
			].map((item, index) => (
				<Grid item xs={6} sx={styles.gridItem} key={index} onMouseEnter={() => handleMouseEnter(index, item.image)} onMouseLeave={handleMouseLeave}>
					<Typography
						sx={{
							...styles.text,
							transform: hoveredItem === index ? "translateY(-100px)" : "translateY(0)",
						}}
					>
						<ChurchIcon sx={{ height: 40, width: 40 }} />
					</Typography>
					<Typography
						sx={{
							...styles.newText,
							opacity: hoveredItem === index ? 1 : 0,
							transform: hoveredItem === index ? "translateY(-70px)" : "translateY(0)",
							maxWidth: "80%",
						}}
					>
						{item.direccion}
					</Typography>
					<Link
						to={item.ubicacion}
						target='_blank'
						rel='noopener noreferrer'
						style={{
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							textDecoration: "none", // Opcional: quita la subrayado
						}}
					>
						<Button
							variant='outlined'
							color='primary'
							sx={{
								...styles.button,
								opacity: hoveredItem === index ? 1 : 0,
								transform: hoveredItem === index ? "translateY(0px)" : "translateY(0)",
							}}
						>
							Ver en el Mapa
						</Button>
					</Link>
				</Grid>
			))}
		</div>
	);
};

export default Seccion4;
