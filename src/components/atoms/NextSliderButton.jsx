import { IconButton } from "@mui/material";
import React from "react";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const NextSliderButton = ({ onClick, size }) => {
	return (
		<IconButton
			onClick={onClick}
			sx={{
				position: "absolute",
				right: "-20px",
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
			{/* <ArrowForwardIosIcon fontSize='large' /> */}
			<ArrowForwardIosIcon fontSize={size} />
		</IconButton>
	);
};

export default NextSliderButton;
