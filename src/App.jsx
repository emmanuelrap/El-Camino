import { HashRouter } from "react-router-dom";
import AppRoutes from "./Routes";
import Loader from "./components/atoms/Loader";
import LoadingScreen from "./components/atoms/LoadingScreen"; // Importa el componente de pantalla de carga
import { Box, ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { useAppContext } from "./context/AppProvider";
import { useEffect, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import ErrorPage from "./pages/ErrorPage";
import FloatingButton from "./components/atoms/FloatingButtons"; // Importa tu componente de botón flotante
import "./assets/fonts/fonts.css";
import FirstLoader from "./components/atoms/FirstLoader";
import FirstLoaderTabs from "./components/atoms/FirstLoaderTabs";

function App() {
	const { isLoadingApp, appSettings, windowWidth, showFloatingButtons, isInDesktop, isFirstLoadingApp, setIsFirstLoadingApp, isFirstLoadingTabsApp, handleLoadPage } = useAppContext();
	const [isFullscreen, setIsFullscreen] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => {
			setIsFirstLoadingApp(false);
		}, 3500);

		return () => clearTimeout(timer);
	}, []);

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
				fontFamily: "Century Gothic",
				color: "#444",
			},
			h2: {
				fontFamily: "Century Gothic",
				color: "#444",
			},
			h3: {
				fontFamily: "Century Gothic",
				color: "#444",
			},
			h4: {
				fontFamily: "Century Gothic",
				color: "#444",
			},
			h5: {
				fontFamily: "Century Gothic",
				color: "#444",
			},
			h6: {
				fontFamily: "Century Gothic",
				color: "#444",
				fontSize: "1rem",
			},
			body1: {
				fontFamily: "Century Gothic",
				color: "#777",
			},
			body2: {
				fontFamily: "Century Gothic",
				color: "#aaa",
				fontSize: "0.9rem",
			},
			button: {
				fontFamily: "Century Gothic",
				fontWeight: "bold",
				letterSpacing: 0.5,
				textTransform: "uppercase",
			},
		},
		palette: {
			primary: {
				main: "#E2b753",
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
					position: "relative", // Para asegurar que el LoadingScreen esté sobre todo el contenido
				}}
			>
				<HashRouter>
					<ErrorBoundary fallback={<ErrorPage />}>
						<AppRoutes windowWidth={windowWidth} isFullscreen={isFullscreen} exitFullscreen={exitFullscreen} enterFullscreen={enterFullscreen} isInDesktop={isInDesktop} />
					</ErrorBoundary>
				</HashRouter>
				{/* LOADERS */}
				<Loader showBackdrop={isLoadingApp} />
				<FirstLoader showBackdrop={isFirstLoadingApp} />
				<FirstLoaderTabs showBackdrop={isFirstLoadingTabsApp} />

				{/* <>
					{showFloatingButtons && (
						<FloatingButton isFullscreen={isFullscreen} exitFullscreen={exitFullscreen} enterFullscreen={enterFullscreen} handleClickFloatingButton={handleClickFloatingButton} />
					)}
				</> */}
			</Box>
		</ThemeProvider>
	);
}

export default App;
