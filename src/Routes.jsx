import React, { useState } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

import NavigationBar from "./components/bars/NavigationBar";
import { Box } from "@mui/material";

import AllModalsComponent from "./components/modals/AllModalsComponent";

function AppRoutes({ windowWidth, isFullscreen, enterFullscreen, exitFullscreen }) {
	const [showNavigationBar, setShowNavigationBar] = useState(true);

	return (
		<>
			{showNavigationBar && <NavigationBar setShowNavigationBar={setShowNavigationBar} />}
			<Box sx={{ margin: "auto", mb: -2, pt: 10, minHeight: "92.1vh", backgroundColor: "#213244 " }}>
				<AllModalsComponent />

				<Routes>
					{/* <Route path="/provocarError" element={<ComponentWithError />} /> */}
					<Route path='/' element={<Home isFullscreen={isFullscreen} exitFullscreen={exitFullscreen} enterFullscreen={enterFullscreen} />} />
					{/* {windowWidth < 800 ? <Route path='/buscar/*' element={<TiendaBuscarMob />} /> : <Route path='/buscar/*' element={<TiendaBuscar />} />} */}
				</Routes>
			</Box>
		</>
	);
}

export default AppRoutes;
