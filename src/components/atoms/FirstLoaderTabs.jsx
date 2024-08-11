import { Avatar } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";
import { keyframes } from "@emotion/react";
import { styled } from "@mui/material/styles";

// Create a styled Avatar component with the animation
const AnimatedAvatar = styled(Avatar)(({ theme }) => ({
	borderRadius: 0,
	width: 400,
	height: "auto",
	boxShadow: theme.shadows[2],
}));

export default function FirstLoaderTabs({ showBackdrop }) {
	return (
		<Backdrop
			sx={{
				zIndex: 99999,
				backgroundColor: "rgba(0, 0, 0, 1)",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				flexDirection: "column",
			}}
			open={showBackdrop}
		>
			<AnimatedAvatar src='/icons/el-camino-logo2.png' />
		</Backdrop>
	);
}
