import { HashRouter } from "react-router-dom";
import AppRoutes from "./Routes";
import Loader from "./components/atoms/Loader";
import { Box, ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { useAppContext } from "./context/AppProvider";
import { useEffect, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import ErrorPage from "./pages/ErrorPage";
import FloatingButton from "./components/atoms/FloatingButtons"; // Importa tu componente de botón flotante

function App() {
	const { isLoadingApp, appSettings, windowWidth, showFloatingButtons } = useAppContext();
	const [isFullscreen, setIsFullscreen] = useState(false);

	useEffect(() => {
		if (windowWidth < 800) {
			document.documentElement.style.zoom = "1";
		} else {
			document.documentElement.style.zoom = "0.9";
		}
	}, [windowWidth]);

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
			fontFamily: appSettings?.typographys?.descriptions || "Oswald",
			h1: {
				fontFamily: appSettings?.typographys?.titles || "Oswald",
			},
			h2: {
				fontFamily: appSettings?.typographys?.heads || "Anton",
			},
			body1: {
				fontFamily: appSettings?.typographys?.descriptions || "Open Sans",
			},
			body2: {
				fontFamily: appSettings?.typographys?.prices || "Montserrat",
			},
			button: {
				fontFamily: "Montserrat",
				fontWeight: 400,
				textTransform: "uppercase",
			},
		},
		palette: {
			primary: {
				main: appSettings?.colors?.primary || "#81b0e0 ",
			},
			secondary: {
				main: "#F4EFE9",
			},
			error: {
				main: appSettings?.colors?.error || "#FF0000",
			},
			success: {
				main: appSettings?.colors?.success || "#008000",
			},
			background: {
				default: appSettings?.colors?.background || "#213244",
			},
		},
	});

	const handleClickFloatingButton = () => {
		console.log("clic en whstasapp");
		const phoneNumber = "523113913306";
		const message = "¡Hola Animazing! Estoy interesado en una figura";

		const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
		// Abre una nueva ventana o pestaña para iniciar la conversación de WhatsApp
		window.open(whatsappLink, "_blank");
	};
	return (
		<ThemeProvider theme={main_theme}>
			<CssBaseline />
			<Box
				sx={{
					backgroundColor: main_theme.palette.background.default,
					backgroundSize: "cover",
					backgroundPosition: "center",
					transition: "background-color 0.5s ease",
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
