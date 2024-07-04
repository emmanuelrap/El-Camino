import * as React from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import { Modal, Box, Typography, Button } from "@mui/material";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const itemData = [
	{
		img: "https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Feventos%2FCAMINO_CON_AMIGOS.png?alt=media&token=868c0695-e31d-454f-9d44-4368f5d6c6b4",
		title: "Breakfast",
		rows: 3,
		cols: 2,
	},
	{
		img: "https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Feventos%2FDEVOCIONAL_KINGDOM.png?alt=media&token=c0b6376c-3939-495b-95d6-25277f0d1567",
		title: "Burger",
		rows: 2,
		cols: 1,
	},
	{
		img: "https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Feventos%2Fencerron.jpg?alt=media&token=971b8f83-535f-4a83-81e2-c34c615ba34f",
		title: "Camera",
		rows: 5,
		cols: 1,
	},
	{
		img: "https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Feventos%2FTEENS_DAY_GOTCHA.jpg?alt=media&token=9ca51bde-4b08-415a-a31e-1bee17aa05fa",
		title: "Hats",
		rows: 4,
		cols: 2,
	},
];

const EventList = () => {
	const [showGallery, setShowGallery] = React.useState(false);
	const [selectedImageIndex, setSelectedImageIndex] = React.useState(0);
	const [hoveredItem, setHoveredItem] = React.useState(null);

	const styles = {
		text: {
			color: "white",
			fontSize: "22px",
			position: "absolute",
			fontWeight: "bold",
			bottom: "10px",
			width: "100%",
			textAlign: "center",
			opacity: 0,
			transition: "all 0.3s ease",
			zIndex: 2,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
		},
		button: {
			position: "absolute",
			bottom: "10px",
			opacity: 0,
			transition: "all 0.3s ease",
			zIndex: 2,
			border: "1px solid #fff",
			borderRadius: 3,
			fontWeight: "bold",
			color: "#fff",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			"&:hover": {
				backgroundColor: "rgba(0, 0, 0, 0.8)",
			},
		},
		overlay: {
			position: "absolute",
			top: 0,
			left: 0,
			right: 0,
			bottom: 0,
			backgroundColor: "rgba(0, 0, 0, 0.2)",
			opacity: 0,
			transition: "opacity 0.3s ease",
			zIndex: 1,
			borderRadius: "8px",
		},
		image: {
			borderRadius: "8px",
			width: "100%",
			height: "100%",
			objectFit: "cover",
			transition: "filter 0.3s ease, transform 0.3s ease",
		},
	};

	const handleMouseEnter = (index) => {
		setHoveredItem(index);
	};

	const handleMouseLeave = () => {
		setHoveredItem(null);
	};

	const handleImageClick = (index) => {
		setSelectedImageIndex(index);
		setShowGallery(true);
	};

	const handleGalleryClose = () => {
		setShowGallery(false);
	};

	const images = itemData.map((item) => ({
		original: item.img,
		thumbnail: item.img,
		description: item.title,
	}));

	return (
		<Box
			sx={{
				overflow: "hidden",
				position: "relative",
				background: "white",
				zIndex: 1,
			}}
		>
			<ImageList variant='quilted' cols={3} rowHeight={120} sx={{ mx: 2, py: 2 }}>
				{itemData.map((item, index) => (
					<ImageListItem
						key={item.img}
						cols={item.cols || 1}
						rows={item.rows || 1}
						onMouseEnter={() => handleMouseEnter(index)}
						onMouseLeave={handleMouseLeave}
						onClick={() => handleImageClick(index)}
						sx={{
							m: 2,
							position: "relative",
							"&:hover": {
								borderRadius: 4,
								border: 5,
								borderColor: "#314055 ",
								transition: "transform 0.3s ease-in-out",

								transform: "scale(1.05)",
							},
						}}
					>
						<img
							src={item.img}
							alt={item.title}
							loading='lazy'
							style={{
								...styles.image,
								filter: hoveredItem === index ? "blur(2px) brightness(0.7)" : "none",
							}}
						/>

						{hoveredItem === index && <Box sx={{ ...styles.overlay, opacity: 1 }}></Box>}

						<Typography
							sx={{
								...styles.text,
								opacity: hoveredItem === index ? 1 : 0,
								transform: hoveredItem === index ? "translateY(-70px)" : "translateY(0)",
							}}
						>
							Texto del Evento
						</Typography>
						<Button
							variant='outlined'
							color='primary'
							sx={{
								...styles.button,
								opacity: hoveredItem === index ? 1 : 0,
								transform: hoveredItem === index ? "translateY(0px)" : "translateY(0)",
								left: "50%",
								transform: "translateX(-50%)",
							}}
						>
							Ver Evento
						</Button>
					</ImageListItem>
				))}
			</ImageList>

			<Modal open={showGallery} onClose={handleGalleryClose}>
				<Box
					sx={{
						position: "absolute",
						top: "50%",
						left: "50%",
						transform: "translate(-50%, -50%)",
						bgcolor: "background.paper",
						boxShadow: 24,
						p: 1,
						width: "80%",
						width: 700,
						height: "95%",
						overflowY: "auto",
					}}
				>
					<ImageGallery items={images} startIndex={selectedImageIndex} showIndex showThumbnails showPlayButton={false} showFullscreenButton={false} showBullets onClose={handleGalleryClose} />
				</Box>
			</Modal>
		</Box>
	);
};

export default EventList;
