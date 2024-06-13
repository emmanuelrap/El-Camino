import * as React from "react";
import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import { styled } from "@mui/material/styles";
import { Stack, Tooltip } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

const StyledFab = styled(Fab)({
	backgroundColor: "#e2b753", // Color de fondo personalizado
	color: "black", // Color del icono
});

export default function FloatingButton({ isFullscreen, exitFullscreen, enterFullscreen, handleClickFloatingButton }) {
	const handleClickWhats = () => {
		handleClickFloatingButton();
	};

	return (
		<Box sx={{ position: "fixed", bottom: "20px", right: "20px" }}>
			<Stack direction={"column"}>
				<StyledFab sx={{ mb: 1 }} aria-label='fullscreen' onClick={isFullscreen ? exitFullscreen : enterFullscreen}>
					{isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
				</StyledFab>

				<StyledFab aria-label='whatsapp' onClick={handleClickWhats}>
					<WhatsAppIcon />
				</StyledFab>
			</Stack>
		</Box>
	);
}
