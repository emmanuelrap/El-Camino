// SliderImagesContainer.jsx
import React, { useEffect, useState } from "react";
import { Avatar, Box, Fade } from "@mui/material";

const SliderImagesContainer = ({ images = [], duration = 3500, width = 400, height = 300 }) => {
	const [currentIndex, setCurrentIndex] = useState(0);

	useEffect(() => {
		if (images.length === 0) {
			console.log("No images provided");
			return;
		}

		const intervalId = setInterval(() => {
			setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
		}, duration);

		return () => clearInterval(intervalId);
	}, [images, duration]);

	return (
		<Box
			sx={{
				position: "relative",
				width: width,
				height: height,
				overflow: "hidden",
			}}
		>
			{images.map((src, index) => (
				<Fade key={index} in={currentIndex === index} timeout={1500}>
					<Avatar
						src={src}
						sx={{
							borderRadius: 2,
							position: "absolute",
							width: width,
							height: height,
							objectFit: "cover",

							opacity: currentIndex === index ? 1 : 0,
							transition: "opacity 1s ease-in-out",
						}}
					/>
				</Fade>
			))}
		</Box>
	);
};

export default SliderImagesContainer;
