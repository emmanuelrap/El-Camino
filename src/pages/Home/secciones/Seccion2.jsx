import React, { useState } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import image1 from "/images/nosotros/nosotros1.png";
import image2 from "/images/nosotros/nosotros2.png";
import image3 from "/images/nosotros/nosotros3.png";
import image4 from "/images/nosotros/nosotros.jpg";

const Seccion2 = () => {
	const [imagenFondo, setImagenFondo] = useState(image1);
	const [hoveredItem, setHoveredItem] = useState(null);

	const styles = {
		container: {
			backgroundImage: `url(${imagenFondo})`,
			backgroundSize: "cover",
			backgroundPosition: "center",
			width: "100%",
			height: "600px",
			display: "grid",
			gridTemplateColumns: "1fr 1fr 1fr 1fr",
			gap: "10px",
			padding: "10px",
			transition: "background-image 0.3s ease-out",
			clipPath: "polygon(0 0, 100% 10%, 100% 100%, 0 100%)",
			position: "relative",
			textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
		},
		overlayImage: {
			position: "absolute",
			top: 0,
			left: 0,
			width: "100%",
			height: "100%",
			backgroundColor: "rgba(0, 0, 0, 0.4)", // Ajusta la opacidad aquí
			zIndex: 1,
			pointerEvents: "none", // Permite que los eventos de mouse pasen a los elementos debajo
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
			textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
		},
		newText: {
			textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
			color: "white",
			fontSize: "18px",
			position: "absolute",
			bottom: "50px",
			width: "100%",
			textAlign: "center",
			opacity: 0,
			transition: "all 0.3s ease",
			zIndex: 2,
		},
		button: {
			position: "absolute",
			bottom: "10px",
			opacity: 0,
			transition: "all 0.3s ease",
			zIndex: 2,
			border: "1px solid #fff", // color del borde
			borderRadius: 3,
			fontWeight: "bold",
			color: "#fff", // Color del texto blanco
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
			<Box sx={styles.overlayImage} /> {/* Capa de opacidad */}
			{[
				{
					text: "GRUPOS EN CASA",
					image: "https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fgrupos%2Fgrupos_en_casa.png?alt=media&token=45f35021-f44e-4116-a457-dd6ae358d120",
				},
				{ text: "EVENTOS", image: image2 },
				{ text: "INVOLÚCRATE", image: image3 },
				{
					text: "QUEREMOS CONOCERTE",
					image: "https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fcontacto%2Fprimera_vez.png?alt=media&token=48318ff5-0753-40ad-a502-1eb7d3e9eb73",
				},
			].map((item, index) => (
				<Grid item xs={3} sx={styles.gridItem} onMouseEnter={() => handleMouseEnter(index, item.image)} onMouseLeave={handleMouseLeave} key={index}>
					<Typography sx={{ ...styles.text, transform: hoveredItem === index ? "translateY(-150px)" : "translateY(0)" }}>{item.text}</Typography>
					<Typography sx={{ ...styles.newText, opacity: hoveredItem === index ? 1 : 0, transform: hoveredItem === index ? "translateY(-70px)" : "translateY(0)" }}>Nuevo Texto</Typography>
					<Button variant='outlined' sx={{ ...styles.button, opacity: hoveredItem === index ? 1 : 0, transform: hoveredItem === index ? "translateY(0px)" : "translateY(0)" }}>
						Botón
					</Button>
				</Grid>
			))}
		</div>
	);
};

export default Seccion2;
