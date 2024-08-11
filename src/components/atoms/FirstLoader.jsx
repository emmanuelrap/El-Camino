import { Avatar } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import { keyframes } from "@emotion/react";
import { styled } from "@mui/material/styles";

// Define the fade-in and fade-out animation
const fadeInOut = keyframes`
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.2;
  }
  100% {
    opacity: 1;
  }
`;

// Create a styled Avatar component with the animation
const AnimatedAvatar = styled(Avatar)(({ theme }) => ({
	borderRadius: 0,
	width: 400,
	height: "auto",
	boxShadow: theme.shadows[2],
	animation: `${fadeInOut} 2.5s infinite`, // Apply the animation
}));

export default function FirstLoader({ showBackdrop }) {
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
