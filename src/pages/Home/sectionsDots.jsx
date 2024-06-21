import React from "react";
import { Box } from "@mui/material";

const SectionDots = ({ sections, currentSection }) => {
	return (
		<Box
			sx={{
				position: "fixed",
				right: "20px",
				top: "50%",
				transform: "translateY(-50%)",
				display: "flex",
				flexDirection: "column",
				gap: "10px",
				zIndex: 1000,
				opacity: currentSection === 1 ? 0 : 1,
				visibility: currentSection === 1 ? "hidden" : "visible",
				transition: "opacity 0.5s, visibility 0.5s",
			}}
		>
			{sections.map((section, index) => (
				<Box
					key={section}
					sx={{
						width: "12px",
						height: "12px",
						borderRadius: "50%",
						border: "2px solid #fff",
						backgroundColor: currentSection === index + 1 ? "#81b0e0" : "transparent",
						transition: "background-color 0.3s, transform 0.2s",
						transform: currentSection === index + 1 ? "scale(1.35)" : "scale(1)",
						boxShadow: currentSection === index + 1 ? "0 0 10px rgba(0, 0, 0, 0.2)" : "none",
					}}
				/>
			))}
		</Box>
	);
};

export default SectionDots;
