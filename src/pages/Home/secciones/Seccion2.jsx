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
		},
		overlayImage: {
			position: "absolute",
			top: 0,
			left: 0,
			width: "100%",
			height: "100%",
			backgroundColor: "rgba(0, 0, 0, 0.5)", // Ajusta la opacidad aquí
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
		},
		newText: {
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
				{ text: "GRUPOS EN CASA", image: image1 },
				{ text: "EVENTOS", image: image2 },
				{ text: "INVOLÚCRATE", image: image3 },
				{ text: "QUEREMOS CONOCERTE", image: image4 },
			].map((item, index) => (
				<Grid item xs={3} sx={styles.gridItem} onMouseEnter={() => handleMouseEnter(index, item.image)} onMouseLeave={handleMouseLeave} key={index}>
					<Typography sx={{ ...styles.text, transform: hoveredItem === index ? "translateY(-150px)" : "translateY(0)" }}>{item.text}</Typography>
					<Typography sx={{ ...styles.newText, opacity: hoveredItem === index ? 1 : 0, transform: hoveredItem === index ? "translateY(-70px)" : "translateY(0)" }}>Nuevo Texto</Typography>
					<Button variant='outlined' color='primary' sx={{ ...styles.button, opacity: hoveredItem === index ? 1 : 0, transform: hoveredItem === index ? "translateY(0px)" : "translateY(0)" }}>
						Botón
					</Button>
				</Grid>
			))}
		</div>
	);
};

export default Seccion2;
