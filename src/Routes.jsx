import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";

import NavigationBar from "./components/bars/NavigationBar";
import { Box } from "@mui/material";

import AllModalsComponent from "./components/modals/AllModalsComponent";
import Eventos from "./pages/Eventos/Eventos";
import Nosotros from "./pages/Nosotros/Nosotros";

import Dar from "./pages/Dar/Dar";

import Administracion from "./pages/Administracion/Administracion";
import TablaAsistentesEvento from "./pages/Administracion/pages/Eventos/TablaAsistentesEvento";
import Footer from "./components/molecules/Footer";
import Ticket from "./pdf/Ticket";
import HomeMob from "./pages/Home/HomeMob";
import EventosMob from "./pages/Eventos/EventosMob";
import { useAppContext } from "./context/AppProvider";

import Hombres from "./pages/Involucrate/Hombres";
import HombresMob from "./pages/Involucrate/HombresMob";
import NinosMob from "./pages/Involucrate/NinosMob";
import Ninos from "./pages/Involucrate/Ninos";
import FormacionMob from "./pages/Involucrate/FormacionMob";
import Formacion from "./pages/Involucrate/Formacion";
import JovenesMob from "./pages/Involucrate/JovenesMob";
import Jovenes from "./pages/Involucrate/Jovenes";
import GruposCasaMob from "./pages/Involucrate/GruposCasaMob";
import GruposCasa from "./pages/Involucrate/GruposCasa";
import Matrimonios from "./pages/Involucrate/Matrimonios";
import MatrimoniosMob from "./pages/Involucrate/MatrimoniosMob";
import MujeresMob from "./pages/Involucrate/MujeresMob";
import Mujeres from "./pages/Involucrate/Mujeres";
import ContactoMob from "./pages/Contacto/ContactoMob";
import Contacto from "./pages/Contacto/Contacto";

import FooterMob from "./components/molecules/FooterMob";
import NosotrosMob from "./pages/Nosotros/NosotrosMob";
import DarMob from "./pages/Dar/DarMob";

function AppRoutes({
  isInDesktop,
  isFullscreen,
  enterFullscreen,
  exitFullscreen,
}) {
  const { isFirstLoadingTabsApp } = useAppContext();
  const [showNavigationBar, setShowNavigationBar] = useState(true);
  const [showFooter, setShowFooter] = useState(true);

  return (
    <>
      {showNavigationBar && (
        <NavigationBar setShowNavigationBar={setShowNavigationBar} />
      )}
      <Box sx={{ margin: "auto" }}>
        <AllModalsComponent />

        <Routes>
          {/* <Route path="/provocarError" element={<ComponentWithError />} /> */}
          {/* Este se ejecuta para saber si dice /horarios y desplazarce */}
          <Route
            path="/:restOfUrl"
            element={
              isInDesktop ? (
                <Home
                  isFullscreen={isFullscreen}
                  exitFullscreen={exitFullscreen}
                  enterFullscreen={enterFullscreen}
                  setShowFooter={setShowFooter}
                />
              ) : (
                <HomeMob
                  isFullscreen={isFullscreen}
                  exitFullscreen={exitFullscreen}
                  enterFullscreen={enterFullscreen}
                  setShowFooter={setShowFooter}
                />
              )
            }
          />
          <Route
            path="/"
            element={
              isInDesktop ? (
                <Home
                  isFullscreen={isFullscreen}
                  exitFullscreen={exitFullscreen}
                  enterFullscreen={enterFullscreen}
                  setShowFooter={setShowFooter}
                />
              ) : (
                <HomeMob
                  isFullscreen={isFullscreen}
                  exitFullscreen={exitFullscreen}
                  enterFullscreen={enterFullscreen}
                  setShowFooter={setShowFooter}
                />
              )
            }
          />
          {/* <Route
            path="/eventos"
            element={isInDesktop ? <Eventos /> : <EventosMob />}
          /> */}

          <Route
            path="/nosotros"
            element={isInDesktop ? <Nosotros /> : <NosotrosMob />}
          />
          <Route path="/dar" element={isInDesktop ? <Dar /> : <DarMob />} />
          <Route
            path="/ayuda"
            element={isInDesktop ? <Contacto /> : <ContactoMob />}
          />

          <Route
            path="/se-parte/formacion"
            element={isInDesktop ? <Formacion /> : <FormacionMob />}
          />
          <Route
            path="/se-parte/ninos"
            element={isInDesktop ? <Ninos /> : <NinosMob />}
          />
          <Route
            path="/se-parte/jovenes"
            element={isInDesktop ? <Jovenes /> : <JovenesMob />}
          />
          <Route
            path="/se-parte/grupos-casa"
            element={isInDesktop ? <GruposCasa /> : <GruposCasaMob />}
          />
          <Route
            path="/se-parte/matrimonios"
            element={isInDesktop ? <Matrimonios /> : <MatrimoniosMob />}
          />
          <Route
            path="/se-parte/mujeres"
            element={isInDesktop ? <Mujeres /> : <MujeresMob />}
          />
          <Route
            path="/se-parte/hombres"
            element={isInDesktop ? <Hombres /> : <HombresMob />}
          />

          <Route path="/tickets/:restOfUrl" element={<Ticket />} />
          <Route
            path="/administracion/asistentes"
            element={<TablaAsistentesEvento />}
          />
          <Route
            path="/administracion"
            element={<Administracion setShowFooter={setShowFooter} />}
          />
        </Routes>

        <Box sx={{ height: 500 }}>
          {/* CAJA INVISIBLE PARA PODER VER EL FOOTER */}
        </Box>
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
            {isInDesktop ? <Footer /> : <FooterMob />}
          </Box>
        )}
      </Box>
    </>
  );
}

export default AppRoutes;
