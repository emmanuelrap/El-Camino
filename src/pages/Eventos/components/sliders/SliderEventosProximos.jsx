import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CardEventoProximo from "../cards/CardEventoProximo";
import { Box, IconButton } from "@mui/material";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

const SliderEventosProximos = () => {
	const settings = {
		infinite: true,
		speed: 500,
		slidesToShow: 3,
		slidesToScroll: 1,
		prevArrow: <CustomPrevArrow />,
		nextArrow: <CustomNextArrow />,
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 2,
				},
			},
			{
				breakpoint: 600,
				settings: {
					slidesToShow: 1,
				},
			},
		],
	};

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
	];

	function CustomPrevArrow(props) {
		const { onClick } = props;
		return (
			<IconButton sx={{ position: "absolute", left: -20, top: "50%", transform: "translateY(-50%)", zIndex: 1, backgroundColor: "#81b0e0 " }} onClick={onClick}>
				<NavigateBeforeIcon />
			</IconButton>
		);
	}

	function CustomNextArrow(props) {
		const { onClick } = props;
		return (
			<IconButton sx={{ position: "absolute", right: -20, top: "50%", transform: "translateY(-50%)", zIndex: 1, backgroundColor: "#81b0e0 " }} onClick={onClick}>
				<NavigateNextIcon />
			</IconButton>
		);
	}

	return (
		<Box sx={{ py: 1, px: 3 }}>
			<Slider {...settings}>
				{eventos.map((evento, index) => (
					<div key={index}>
						<CardEventoProximo imagen={evento} />
					</div>
				))}
			</Slider>
		</Box>
	);
};

export default SliderEventosProximos;
