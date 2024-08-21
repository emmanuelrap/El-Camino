import * as React from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import { Box, Typography, Button } from "@mui/material";
import ModalEventoSeleccionado from "./modales/ModalEventoSeleccionado";
import { useAppContext } from "../../../context/AppProvider";

const EventList = ({ events }) => {
	const { isInDesktop } = useAppContext();
	const [imageModalOpen, setImageModalOpen] = React.useState(false);
	const [selectedEvent, setSelectedEvent] = React.useState(null);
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

	const handleImageClick = (event) => {
		setSelectedEvent(event);
		setImageModalOpen(true);
	};

	// Ordenar eventos por item.additionalInfo.order
	const sortedEvents = [...events].sort((a, b) => (a.additionalInfo?.order || 0) - (b.additionalInfo?.order || 0));

	return (
		<Box
			sx={{
				overflowX: "hidden",
				position: "relative",
				background: "white",
				zIndex: 1,
				boxSizing: "border-box",
			}}
		>
			<ImageList variant='quilted' cols={4} rowHeight={isInDesktop ? 250 : 80} sx={{ mx: isInDesktop ? 2 : 1, py: isInDesktop ? 2 : 1 }}>
				{sortedEvents.map((item, index) => (
					<ImageListItem
						key={item._id}
						cols={item.additionalInfo.columns || 1}
						rows={item.additionalInfo.rows || 1}
						onMouseEnter={() => handleMouseEnter(index)}
						onMouseLeave={handleMouseLeave}
						onClick={() => handleImageClick(item)}
						sx={{
							m: isInDesktop ? 2 : 0.5,
							position: "relative",
							"&:hover": {
								borderRadius: 4,
								border: 5,
								borderColor: "#314055",
								transition: "transform 0.3s ease-in-out",
								transform: "scale(1.05)",
							},
						}}
					>
						<img
							src={item?.image?.url}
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
							{item.title}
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

			<ModalEventoSeleccionado setImageModalOpen={setImageModalOpen} imageModalOpen={imageModalOpen} selectedEvent={selectedEvent} />
		</Box>
	);
};

export default EventList;
