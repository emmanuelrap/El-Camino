import { Box } from "@mui/material";
import React from "react";
import SliderEventosProximos from "./components/sliders/SliderEventosProximos";
import GaleriaTodosLosEventos from "./components/galeria/GaleriaTodosLosEventos";

const Eventos = () => {
	return (
		<Box>
			<img src='/images/eventos/eventoGrande.png' style={{ width: "100%" }} />
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='100%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0))",
					zIndex: 1,
				}}
			/>
			<Box sx={{ maxWidth: 1200, m: "auto" }}>
				<h2>Los eventos mas Cercanos</h2>
				<SliderEventosProximos />
				<br />
				<h2>Eventos para Niños</h2>
				<SliderEventosProximos />
				<br />
				<h2>Eventos para Mujeres</h2>
				<SliderEventosProximos />
				<br />
				<h2>Todos los Eventos</h2>
				<GaleriaTodosLosEventos />
				<br />
			</Box>
		</Box>
	);
};

export default Eventos;
