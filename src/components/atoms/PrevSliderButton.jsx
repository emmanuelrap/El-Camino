import { IconButton } from "@mui/material";
import React from "react";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const PrevSliderButton = ({ onClick, size }) => {
	return (
		<IconButton
			onClick={onClick}
			sx={{
				position: "absolute",
				left: "-20px",
				top: "40%",
				transform: "translateY(0%)",
				zIndex: 1,
				color: "#213244",
				backgroundColor: "#E2b753",
				"&:hover": {
					backgroundColor: "#fff",
				},
			}}
		>
			<ArrowBackIosNewIcon fontSize={size} />
		</IconButton>
	);
};

export default PrevSliderButton;
