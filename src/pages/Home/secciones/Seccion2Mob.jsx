// import React, { useState, useEffect, useRef } from "react";
// import { Box, Grid, Typography, Button, Stack, Avatar } from "@mui/material";

// const Seccion2Mob = ({ personalizacion }) => {
// 	return (
// 		<Stack direction={"column"} sx={{ mb: 5, background: "#fff" }}>
// 			{[
// 				{
// 					title: "GRUPOS EN CASA",
// 					text: "Grupos pequeños de personas, nos reunimos una vez a la semana, aprendemos de la palabra y hacemos comunidad.",
// 					textButton: "Encuentra tu grupo",
// 					image: personalizacion?.imagen2,
// 					url: "#/se-parte/grupos-casa",
// 				},
// 				{
// 					title: "EVENTOS",
// 					text: "En nuestra agenda tenemos eventos para toda la familia. Seguro hay alguno de tu interés. ¡No te quedes fuera!",
// 					textButton: "Agenda 2024",
// 					image: personalizacion?.imagen3,
// 					url: "#/eventos",
// 				},
// 				{
// 					title: "INVOLÚCRATE",
// 					text: "Como iglesia creemos que hay espacio para todos, y por ello brindamos grupos específicos, para atender cada necesidad y a cada generación.",
// 					textButton: "Más información",
// 					image: personalizacion?.imagen4,
// 					url: "#/se-parte/ninos",
// 				},
// 			].map((item, index) => (
// 				<Stack direction={"column"}>
// 					{/* sx={{ background: index % 2 == 0 ? "#ddd" : "#fff" }} */}
// 					<Avatar
// 						src={item.image}
// 						sx={{
// 							borderRadius: 0,
// 							width: "100%",
// 							height: 200, // Ajusta la altura según tus necesidades
// 							objectFit: "cover", // Asegura que la imagen se recorte adecuadamente
// 							overflow: "hidden", // Asegura que no haya desbordamiento
// 						}}
// 					/>
// 					<Typography variant='h6' sx={{ fontWeight: "bold", textAlign: "center", my: 3, color: "black" }}>
// 						{item.title}
// 					</Typography>
// 					<Typography variant='body2' sx={{ fontSize: 18, mx: 4, textAlign: "justify", color: "black" }}>
// 						{item.text}
// 					</Typography>
// 					<Button variant='contained' sx={{ border: "1px solid #fff", borderRadius: 3, fontWeight: "bold", color: "#fff", width: 280, mx: "auto", mt: 3, mb: 5, py: 1.5, background: "#000" }}>
// 						{item.textButton}
// 					</Button>
// 				</Stack>
// 			))}
// 		</Stack>
// 	);
// };

// export default Seccion2Mob;

import React, { useState, useEffect, useRef } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";

const Seccion2 = ({ personalizacion }) => {
	const [imagenFondo, setImagenFondo] = useState("");
	const [hoveredItem, setHoveredItem] = useState(null);
	const [textHeight, setTextHeight] = useState(0);
	const [imagesLoaded, setImagesLoaded] = useState(false);
	const textRef = useRef(null);

	// Actualiza imageUrls para tener solo 3 imágenes
	const imageUrls = [personalizacion?.imagen2, personalizacion?.imagen3, personalizacion?.imagen4];

	useEffect(() => {
		setImagenFondo(personalizacion?.imagen2);
		preLoadImages(imageUrls);
	}, [personalizacion]);

	useEffect(() => {
		if (hoveredItem !== null && textRef.current) {
			setTextHeight(textRef.current.offsetHeight);
		}
	}, [hoveredItem]);

	const preLoadImages = (urls) => {
		let loadedCount = 0;
		urls.forEach((url) => {
			if (url) {
				const img = new Image();
				img.src = url;
				img.onload = () => {
					loadedCount++;
					if (loadedCount === urls.length) {
						setImagesLoaded(true);
					}
				};
				img.onerror = () => {
					loadedCount++;
					if (loadedCount === urls.length) {
						setImagesLoaded(true);
					}
				};
			} else {
				loadedCount++;
				if (loadedCount === urls.length) {
					setImagesLoaded(true);
				}
			}
		});
	};

	const styles = {
		container: {
			backgroundImage: imagesLoaded ? `url(${imagenFondo})` : `url(placeholder-image-url)`,
			backgroundSize: "100% 120%", // Ajusta el zoom
			backgroundPosition: "top center", // Enfoca la parte superior
			width: "100%",
			height: "300px",
			display: "grid",
			gridTemplateColumns: "1fr 1fr 1fr", // Cambiado a 3 columnas
			gap: "5px",
			padding: "5px",
			transition: "background-image 0.3s ease-out",
			clipPath: "polygon(0 10%, 100% 0%, 100% 100%, 0 100%)",
			position: "relative",
			textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)",
			marginBottom: "40px",
		},
		overlayImage: {
			position: "absolute",
			top: 0,
			left: 0,
			width: "100%",
			height: "100%",
			backgroundColor: "rgba(0, 0, 0, 0.5)",
			zIndex: 1,
			pointerEvents: "none",
		},
		title: {
			fontWeight: "bold",
			color: "white",
			fontSize: "12px",
			position: "absolute",
			bottom: "10px",
			textAlign: "left",
			width: "80%",
			marginLeft: "6%",
			transition: "all 0.3s ease",
			zIndex: 2,
			textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)",
		},
		newText: {
			width: "100%",
			marginLeft: "6%",
			textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)",
			color: "white",
			fontSize: "10px",
			position: "absolute",
			bottom: "10px",
			textAlign: "left",
			opacity: 0,
			transition: "all 0.3s ease",
			zIndex: 2,
		},
		button: {
			marginLeft: "6%",
			width: "80%",
			position: "absolute",
			bottom: "20px",
			opacity: 0,
			transition: "all 0.3s ease",
			zIndex: 2,
			padding: 0.5,
			border: "1px solid #fff",
			borderRadius: 3,
			fontWeight: "bold",
			color: "#fff",
			fontSize: "10px",
			"&:hover": {
				backgroundColor: "rgba(0, 0, 0, 0.8)",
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
					title: "GRUPOS",
					text: "Grupos pequeños de personas,  aprendemos de la palabra y hacemos comunidad.",
					textButton: "Encontrar",
					image: personalizacion?.imagen2,
					url: "#/se-parte/grupos-casa",
				},
				{
					title: "EVENTOS",
					text: "Seguro hay alguno de tu interés. ¡No te quedes fuera!",
					textButton: "Agenda",
					image: personalizacion?.imagen3,
					url: "#/eventos",
				},
				{
					title: "INVOLÚCRATE",
					text: "Hay espacio para todos,brindamos grupos específicos, para atender cada necesidad",
					textButton: "Saber más ",
					image: personalizacion?.imagen4,
					url: "#/se-parte/ninos",
				},
				// El item para "CONTÁCTANOS" ha sido eliminado
			].map((item, index) => (
				<Grid
					item
					xs={4} // Cambiado para 3 columnas (cada columna ocupa 4 de 12)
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
							bottom: hoveredItem === index ? `calc(50px + ${textHeight}px)` : "10px",
						}}
					>
						{item.title}
					</Typography>
					<Typography
						ref={hoveredItem === index ? textRef : null}
						sx={{
							...styles.newText,
							opacity: hoveredItem === index ? 1 : 0,
							transform: hoveredItem === index ? "translateY(-35px)" : "translateY(0)",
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
							transform: hoveredItem === index ? "translateY(12px)" : "translateY(0)",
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
