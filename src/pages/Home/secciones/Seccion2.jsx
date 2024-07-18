import React, { useState, useEffect, useRef } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import image1 from "/images/nosotros/nosotros1.png";
import image2 from "/images/nosotros/nosotros2.png";
import image3 from "/images/nosotros/nosotros3.png";
import image4 from "/images/nosotros/nosotros.jpg";

const imagesToPreload = [
	image1,
	image2,
	image3,
	image4,
	"https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fgrupos%2Fgrupos_casa_3.png?alt=media&token=796bf928-1af1-45f7-990f-e2f263e00343",
	"https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fcontacto%2Fprimera_vez.png?alt=media&token=48318ff5-0753-40ad-a502-1eb7d3e9eb73",
];

const preloadImages = (images) => {
	images.forEach((image) => {
		const img = new Image();
		img.src = image;
	});
};

const Seccion2 = () => {
	const [imagenFondo, setImagenFondo] = useState(image1);
	const [hoveredItem, setHoveredItem] = useState(null);
	const [textHeight, setTextHeight] = useState(0);
	const textRef = useRef(null);

	useEffect(() => {
		preloadImages(imagesToPreload);
	}, []);

	useEffect(() => {
		if (hoveredItem !== null && textRef.current) {
			setTextHeight(textRef.current.offsetHeight);
		}
	}, [hoveredItem]);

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
			textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)",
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
		title: {
			fontWeight: "bold",
			color: "white",
			fontSize: "22px",
			position: "absolute",
			bottom: "10px",
			textAlign: "left",
			width: "80%",
			marginLeft: "12%",
			transition: "all 0.3s ease",
			zIndex: 2,
			textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)",
		},
		newText: {
			width: "80%",
			marginLeft: "12%",
			textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)",
			color: "white",
			fontSize: "18px",
			position: "absolute",
			bottom: "10px",
			textAlign: "left",
			opacity: 0,
			transition: "all 0.3s ease",
			zIndex: 2,
		},
		button: {
			marginLeft: "12%",
			width: "75%",
			position: "absolute",
			bottom: "10px",
			opacity: 0,
			transition: "all 0.3s ease",
			zIndex: 2,
			padding: 1,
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
					title: "GRUPOS EN CASA",
					text: "Grupos pequeños de personas, nos reunimos una vez a la semana, aprendemos de la palabra y hacemos comunidad.",
					textButton: "Encuentra tu grupo",
					image: "https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fgrupos%2Fgrupos_casa_3.png?alt=media&token=796bf928-1af1-45f7-990f-e2f263e00343",
					url: "/involucrate/grupos-casa",
				},
				{
					title: "EVENTOS",
					text: "En nuestra agenda tenemos eventos para toda la familia. Seguro hay alguno de tu interés. ¡No te quedes fuera!",
					textButton: "Agenda 2024",
					image: image2,
					url: "#/eventos",
				},
				{
					title: "INVOLÚCRATE",
					text: "Como iglesia creemos que hay espacio para todos, y por ello brindamos grupos específicos, para atender cada necesidad y a cada generación.",
					textButton: "Más información",
					image: image3,
					url: "#/involucrate/ninos",
				},
				{
					title: "CONTÁCTANOS",
					text: "Queremos estar cerca de ti y acompañarte en tu caminar con Dios. ¡Escríbenos cómo podemos ayudarte!",
					textButton: "Comienza aquí",
					url: "#/contacto",
					image: "https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fcontacto%2Fprimera_vez.png?alt=media&token=48318ff5-0753-40ad-a502-1eb7d3e9eb73",
				},
			].map((item, index) => (
				<Grid
					item
					xs={3}
					sx={{
						...styles.gridItem,
						borderLeft: index !== 0 ? "1px solid #CCC" : "none",
					}}
					onMouseEnter={() => handleMouseEnter(index, item.image)}
					onMouseLeave={handleMouseLeave}
					key={index}
				>
					<Typography
						sx={{
							...styles.title,
							bottom: hoveredItem === index ? `calc(100px + ${textHeight}px)` : "10px",
						}}
					>
						{item.title}
					</Typography>
					<Typography
						ref={hoveredItem === index ? textRef : null}
						sx={{
							...styles.newText,
							opacity: hoveredItem === index ? 1 : 0,
							transform: hoveredItem === index ? "translateY(-70px)" : "translateY(0)",
						}}
					>
						{item.text}
					</Typography>
					<Button
						variant='outlined'
						onClick={() => {
							window.location.href = item.url;
						}}
						sx={{
							...styles.button,
							opacity: hoveredItem === index ? 1 : 0,
							transform: hoveredItem === index ? "translateY(0px)" : "translateY(0)",
						}}
					>
						{item.textButton}
					</Button>
				</Grid>
			))}
		</div>
	);
};

export default Seccion2;
