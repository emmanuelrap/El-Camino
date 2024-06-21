import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CardEventoProximo from "../cards/CardEventoProximo";
import { Box, Grid, IconButton } from "@mui/material";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

const GaleriaTodosLosEventos = () => {
	const eventos = [
		"/images/eventos/eventos1.png",
		"/images/eventos/eventos2.png",
		"/images/eventos/eventos3.png",
		"/images/eventos/eventos1.png",
		"/images/eventos/eventos2.png",
		"/images/eventos/eventos3.png",
		"/images/eventos/eventos1.png",
		"/images/eventos/eventos2.png",
		"/images/eventos/eventos3.png",
		"/images/eventos/eventos1.png",
		"/images/eventos/eventos2.png",
		"/images/eventos/eventos3.png",
	];

	return (
		<Grid container spacing={0} justifyContent='center'>
			{eventos.map((evento, index) => (
				<Grid item key={index} xs={12} sm={6} md={4} lg={3}>
					<CardEventoProximo imagen={evento} />
				</Grid>
			))}
		</Grid>
	);
};

export default GaleriaTodosLosEventos;
