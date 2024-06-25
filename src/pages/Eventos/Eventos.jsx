import React from "react";
import SliderEventosProximos from "./components/sliders/SliderEventosProximos";
import GaleriaTodosLosEventos from "./components/galeria/GaleriaTodosLosEventos";
import { Box, Typography, Grid, Paper, Button, styled } from "@mui/material";
import { keyframes } from "@mui/system";
import EventList from "./components/EventList";

const growAnimation = keyframes`
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.05);
  }
`;

const Eventos = () => {
	return (
		<Box>
			{/* BANNER */}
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

			<EventList />
		</Box>
	);
};

export default Eventos;
