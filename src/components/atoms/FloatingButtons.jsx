import * as React from "react";
import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import { styled } from "@mui/material/styles";
import { Stack } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { useEffect } from "react";
import { useState } from "react";
import { useAppContext } from "../../context/AppProvider";

const StyledFab = styled(Fab)({
	backgroundColor: "#fff", // Color de fondo personalizado
	color: "black", // Color del icono
});

export default function FloatingButton({ handleClickFloatingButton }) {
	const [showScrollButton, setShowScrollButton] = useState(false);

	const handleScroll = () => {
		if (window.scrollY > 0) {
			setShowScrollButton(true);
		} else {
			setShowScrollButton(false);
		}
	};

	useEffect(() => {
		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	const handleClickWhats = () => {
		handleClickFloatingButton();
	};

	return (
		<Box sx={{ position: "fixed", bottom: "100px", right: "30px" }}>
			<Stack direction={"column"}>
				{showScrollButton && (
					<StyledFab aria-label='whatsapp' onClick={handleClickWhats} sx={{ width: 50, height: 50 }}>
						<WhatsAppIcon color='#000' />
					</StyledFab>
				)}
			</Stack>
		</Box>
	);
}
