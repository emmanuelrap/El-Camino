import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";

export default function Loader({ showBackdrop }) {
	return (
		<Backdrop
			sx={{
				color: "#fff",
				zIndex: 99999, // Asegura que esté encima de los modales también
			}}
			open={showBackdrop}
		>
			<CircularProgress color='inherit' size={80} />
		</Backdrop>
	);
}
