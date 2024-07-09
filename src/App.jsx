import { HashRouter } from "react-router-dom";
import AppRoutes from "./Routes";
import Loader from "./components/atoms/Loader";
import { Box, ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { useAppContext } from "./context/AppProvider";
import { useEffect, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import ErrorPage from "./pages/ErrorPage";
import FloatingButton from "./components/atoms/FloatingButtons"; // Importa tu componente de botón flotante
import "./assets/fonts/fonts.css";

function App() {
	const { isLoadingApp, appSettings, windowWidth, showFloatingButtons } = useAppContext();
	const [isFullscreen, setIsFullscreen] = useState(false);

	const enterFullscreen = () => {
		const elem = document.documentElement;
		if (elem.requestFullscreen) {
			elem.requestFullscreen();
		} else if (elem.mozRequestFullScreen) {
			elem.mozRequestFullScreen();
		} else if (elem.webkitRequestFullscreen) {
			elem.webkitRequestFullscreen();
		} else if (elem.msRequestFullscreen) {
			elem.msRequestFullscreen();
		}
		setIsFullscreen(true);
	};

	const exitFullscreen = () => {
		if (document.exitFullscreen) {
			document.exitFullscreen();
		} else if (document.mozCancelFullScreen) {
			document.mozCancelFullScreen();
		} else if (document.webkitExitFullscreen) {
			document.webkitExitFullscreen();
		} else if (document.msExitFullscreen) {
			document.msExitFullscreen();
		}
		setIsFullscreen(false);
	};

	useEffect(() => {
		const handleFullscreenChange = () => {
			if (!document.fullscreenElement) {
				setIsFullscreen(false);
			}
		};
		document.addEventListener("fullscreenchange", handleFullscreenChange);
		document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
		document.addEventListener("mozfullscreenchange", handleFullscreenChange);
		document.addEventListener("MSFullscreenChange", handleFullscreenChange);

		return () => {
			document.removeEventListener("fullscreenchange", handleFullscreenChange);
			document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
			document.removeEventListener("mozfullscreenchange", handleFullscreenChange);
			document.removeEventListener("MSFullscreenChange", handleFullscreenChange);
		};
	}, []);

	const main_theme = createTheme({
		typography: {
			fontFamily: "Century Gothic",
			h1: {
				fontFamily: "Questrial",
			},
			h2: {
				fontFamily: "Questrial",
			},
			body1: {
				fontFamily: "Questrial",
			},
			body2: {
				fontFamily: "Questrial",
			},
			button: {
				fontFamily: "Questrial",
				fontWeight: 400,
				textTransform: "uppercase",
			},
		},
		palette: {
			primary: {
				main: "#002e82",
			},
			secondary: {
				main: "#e0c070",
			},
			error: {
				main: "#FF0000",
			},
			success: {
				main: "#008000",
			},
			background: {
				default: "#FFF",
			},
		},
	});

	const handleClickFloatingButton = () => {
		console.log("clic en whstasapp");
		const phoneNumber = "523113913306";
		const message = "¡Hola Iglesia el Camino! Estoy interesado en ";

		const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
		// Abre una nueva ventana o pestaña para iniciar la conversación de WhatsApp
		window.open(whatsappLink, "_blank");
	};
	return (
		<ThemeProvider theme={main_theme}>
			<CssBaseline />
			<Box
				sx={{
					backgroundColor: "#EEE",
					backgroundSize: "cover",
					backgroundPosition: "center",
					transition: "background-color 0.5s ease",
					overflowX: "hidden",
				}}
			>
				<HashRouter>
					<ErrorBoundary fallback={<ErrorPage />}>
						<AppRoutes windowWidth={windowWidth} isFullscreen={isFullscreen} exitFullscreen={exitFullscreen} enterFullscreen={enterFullscreen} />
					</ErrorBoundary>
				</HashRouter>
				<Loader showBackdrop={isLoadingApp} />
				{showFloatingButtons && <FloatingButton isFullscreen={isFullscreen} exitFullscreen={exitFullscreen} enterFullscreen={enterFullscreen} handleClickFloatingButton={handleClickFloatingButton} />}
			</Box>
		</ThemeProvider>
	);
}

export default App;
