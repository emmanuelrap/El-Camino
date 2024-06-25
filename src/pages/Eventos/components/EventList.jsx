import * as React from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import { Modal, Box } from "@mui/material";
import { useAppContext } from "../../../context/AppProvider";

const itemData = [
	{
		img: "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e",
		title: "Breakfast",
		rows: 3,
		cols: 2,
	},
	{
		img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d",
		title: "Burger",
		rows: 2,
		cols: 2,
	},
	{
		img: "https://images.unsplash.com/photo-1522770179533-24471fcdba45",
		title: "Camera",
		rows: 3,
		cols: 2,
	},
	{
		img: "https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c",
		title: "Coffee",
		rows: 2,
		cols: 1,
	},
	{
		img: "https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c",
		title: "Coffee",
		rows: 2,
		cols: 1,
	},
	{
		img: "https://images.unsplash.com/photo-1533827432537-70133748f5c8",
		title: "Hats",
		rows: 2,
		cols: 2,
	},
	{
		img: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62",
		title: "Honey",
		author: "@arwinneil",
		rows: 2,
		cols: 2,
	},
	{
		img: "https://images.unsplash.com/photo-1516802273409-68526ee1bdd6",
		title: "Basketball",
		rows: 3,
		cols: 2,
	},
	{
		img: "https://images.unsplash.com/photo-1518756131217-31eb79b20e8f",
		title: "Fern",
		rows: 2,
		cols: 2,
	},
];

function srcset(image, size, rows = 1, cols = 1) {
	return {
		src: `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format`,
		srcSet: `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format&dpr=2 2x`,
	};
}

const EventList = () => {
	const [showGallery, setShowGallery] = React.useState(false);
	const [selectedImageIndex, setSelectedImageIndex] = React.useState(0);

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
		<>
			<ImageList variant='quilted' cols={4} rowHeight={121} sx={{ mx: 0.5 }}>
				{itemData.map((item, index) => (
					<ImageListItem
						key={item.img}
						cols={item.cols || 1}
						rows={item.rows || 1}
						onClick={() => {
							handleImageClick(index);
						}}
						sx={{
							"&:hover": {
								border: 5,
								borderColor: "#314055 ",
							},
						}}
					>
						<img {...srcset(item.img, 120, item.rows, item.cols)} alt={item.title} loading='lazy' />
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
		</>
	);
};

export default EventList;
