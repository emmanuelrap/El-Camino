import React, { useState } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";

import NavigationBar from "./components/bars/NavigationBar";
import { Box } from "@mui/material";

import AllModalsComponent from "./components/modals/AllModalsComponent";
import Eventos from "./pages/Eventos/Eventos";
import Nosotros from "./pages/Nosotros/Nosotros";

import Dar from "./pages/Dar/Dar";
import Mensajes from "./pages/Mensajes/Mensajes";
import Ninos from "./pages/Involucrate/Ninos";
import Formacion from "./pages/Involucrate/Formacion";
import Jovenes from "./pages/Involucrate/Jovenes";
import GruposCasa from "./pages/Involucrate/GruposCasa";
import Matrimonios from "./pages/Involucrate/Matrimonios";
import Mujeres from "./pages/Involucrate/Mujeres";
import Contacto from "./pages/Contacto/Contacto";
import Administracion from "./pages/Administracion/Administracion";
import TablaAsistentesEvento from "./pages/Administracion/pages/Eventos/TablaAsistentesEvento";
import Footer from "./components/molecules/Footer";
import Ticket from "./pdf/Ticket";
import HomeMob from "./pages/Home/HomeMob";
import EventosMob from "./pages/Eventos/EventosMob";
import { useAppContext } from "./context/AppProvider";
import Hombres from "./pages/Involucrate/Hombres";

function AppRoutes({ isInDesktop, isFullscreen, enterFullscreen, exitFullscreen }) {
	const { handleLoadPage, isFirstLoadingTabsApp } = useAppContext();
	const [showNavigationBar, setShowNavigationBar] = useState(true);
	const [showFooter, setShowFooter] = useState(true);

	return (
		<>
			{showNavigationBar && <NavigationBar setShowNavigationBar={setShowNavigationBar} />}
			<Box sx={{ margin: "auto" }}>
				<AllModalsComponent />

				<Routes>
					{/* <Route path="/provocarError" element={<ComponentWithError />} /> */}
					{/* Este se ejecuta para saber si dice /horarios y desplazarce */}
					<Route
						path='/:restOfUrl'
						element={
							isInDesktop ? (
								<Home isFullscreen={isFullscreen} exitFullscreen={exitFullscreen} enterFullscreen={enterFullscreen} setShowFooter={setShowFooter} />
							) : (
								<HomeMob isFullscreen={isFullscreen} exitFullscreen={exitFullscreen} enterFullscreen={enterFullscreen} setShowFooter={setShowFooter} />
							)
						}
					/>
					<Route
						path='/'
						element={
							isInDesktop ? (
								<Home isFullscreen={isFullscreen} exitFullscreen={exitFullscreen} enterFullscreen={enterFullscreen} setShowFooter={setShowFooter} />
							) : (
								<HomeMob isFullscreen={isFullscreen} exitFullscreen={exitFullscreen} enterFullscreen={enterFullscreen} setShowFooter={setShowFooter} />
							)
						}
					/>
					<Route path='/eventos' element={isInDesktop ? <Eventos /> : <EventosMob />} />
					<Route path='/nosotros' element={<Nosotros />} />
					<Route path='/dar' element={<Dar />} />
					{/* <Route path='/mensajes' element={<Mensajes />} /> */}
					<Route path='/se-parte/formacion' element={<Formacion />} />
					<Route path='/se-parte/ninos' element={<Ninos />} />
					<Route path='/se-parte/jovenes' element={<Jovenes />} />
					<Route path='/se-parte/grupos-casa' element={<GruposCasa />} />
					<Route path='/se-parte/matrimonios' element={<Matrimonios />} />
					<Route path='/se-parte/mujeres' element={<Mujeres />} />
					<Route path='/se-parte/hombres' element={<Hombres />} />
					<Route path='/contacto' element={<Contacto />} />
					<Route path='/tickets/:restOfUrl' element={<Ticket />} />
					<Route path='/administracion/asistentes' element={<TablaAsistentesEvento />} />
					<Route path='/administracion' element={<Administracion setShowFooter={setShowFooter} />} />
					{/* {windowWidth < 800 ? <Route path='/buscar/*' element={<TiendaBuscarMob />} /> : <Route path='/buscar/*' element={<TiendaBuscar />} />} */}
				</Routes>
				<Box sx={{ height: 550 }}></Box>
				{/* Footer */}

				{showFooter && !isFirstLoadingTabsApp && (
					<Box
						sx={{
							position: "fixed",
							bottom: 0,
							left: 0,
							zIndex: 0,
							width: "100%",
						}}
					>
						<Footer isInDesktop={isInDesktop} />
					</Box>
				)}
			</Box>
		</>
	);
}

export default AppRoutes;
