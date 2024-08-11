import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import AppProvider from "./context/AppProvider.jsx";
import ToastProvider from "./context/ToastProvider.jsx";
import LoadingScreen from "./components/atoms/LoadingScreen.jsx";

// Estilos del scrollbar
const scrollbarStyles = `
  /* Estilo del scrollbar */
  ::-webkit-scrollbar {
    width: 6px; 
    background-color: #1f1f1f;
  }

  ::-webkit-scrollbar:horizontal {
    height: 6px; /* Ancho del scrollbar horizontal */
    background-color: #1f1f1f; /* Color de fondo del scrollbar */
  }

  /* Estilo del thumb (la parte que puedes arrastrar) */
  ::-webkit-scrollbar-thumb {
    background-color: #fff;  /* Color del thumb */
    border-radius: 8px; /* Radio de borde del thumb */
  }

  /* Cambio de color del thumb cuando se le pasa el mouse */
  ::-webkit-scrollbar-thumb:hover {
    background-color: #fff;
  }
`;

const Main = () => {
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		// Simula el tiempo de carga. Aquí puedes reemplazar esto con una lógica real.
		const timer = setTimeout(() => {
			setIsLoading(false); // Oculta la pantalla de carga cuando la aplicación está lista
		}, 2000); // Ajusta el tiempo según sea necesario

		return () => clearTimeout(timer);
	}, []);

	return (
		<React.StrictMode>
			<style>{scrollbarStyles}</style>
			<AppProvider>
				<ToastProvider>
					<App />
				</ToastProvider>
			</AppProvider>
		</React.StrictMode>
	);
};

ReactDOM.createRoot(document.getElementById("root")).render(<Main />);
