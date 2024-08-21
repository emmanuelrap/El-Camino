import React, { useEffect, useState } from "react";
import SliderEventosProximos from "./components/sliders/SliderEventosProximos";
import GaleriaTodosLosEventos from "./components/galeria/GaleriaTodosLosEventos";
import { Box, Typography, Grid, Paper, Button, styled } from "@mui/material";
import { keyframes } from "@mui/system";
import EventList from "./components/EventList";
import { scrollToTop } from "../../utils/screen";
import { getEvents } from "../../api/gets";
import { useAppContext } from "../../context/AppProvider";
import { toast } from "react-toastify";
import usePersonalization from "../../hooks/usePersonalization";

const EventosMob = () => {
	const { windowWidth, showFloatingButtons, setShowFloatingButtons, setIsLoadingApp, setIsFirstLoadingTabsApp } = useAppContext();
	const { personalizacion, reload, setReload } = usePersonalization("EVENTOS");
	const [events, setEvents] = useState([]);

	useEffect(() => {
		setIsFirstLoadingTabsApp(true);
		async function fetchData() {
			try {
				const eventsData = await getEvents();
				setEvents(eventsData);
			} catch (error) {
				console.error("Error fetching events:", error);
				toast.error("No se pudieron cargar los eventos");
			} finally {
				setTimeout(() => {
					setIsFirstLoadingTabsApp(false);
				}, 500);
			}
		}
		fetchData();
	}, []);

	useEffect(() => {
		console.log("events", events);
	}, [events]);

	useEffect(() => {
		scrollToTop();
	}, []);

	return (
		<Box>
			{/* BANNER */}
			<Box
				sx={{
					height: "40vh",
					overflow: "hidden",
					position: "relative",
					zIndex: 1,
					background: "#FFF",
				}}
			>
				<img src={personalizacion?.imagen1} style={{ width: "100%", height: "40vh", objectFit: "cover" }} />
			</Box>
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='20%'
				sx={{
					background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0))",
					zIndex: 1,
				}}
			/>

			<EventList events={events} />
		</Box>
	);
};

export default EventosMob;
