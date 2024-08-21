import React from "react";
import { Image } from "antd";

const ImageAnt = ({ image = "", height, width }) => {
	return (
		<Image
			width={width}
			height={height}
			src={image}
			style={{
				borderRadius: "12px", // Bordes redondeados
				objectFit: "cover",
			}}
		/>
	);
};

export default ImageAnt;
