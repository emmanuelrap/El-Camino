import React, { useState, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Box, Button, Typography } from "@mui/material";

// Datos de ejemplo como constante
const ticketExample = {
	event: {
		title: "Camino con Amigos",
		subtitle: "The Ultimate Anime Experience",
		startDate: new Date("2024-07-15T10:00:00.000Z"),
		location: {
			venue: "Los Angeles Convention Center",
			address: "1201 S Figueroa St, Los Angeles, CA 90015, USA",
		},
		image: {
			url: "/images/contactanos/contactanos.jpg",
		},
	},
	info_ticket: {
		quantity: 2,
		price: 50,
		secretWord: "Catedral",
	},
	totalPrice: 100,
	purchaseDate: new Date("2024-07-09T12:34:56.000Z"),
	status: "PAGADO",
	info_customers: [
		{
			telephone: "3113913306",
			email: "emmanuelzzz123@gmail.com",
			name: "Carlos Zambrano",
		},
	],
	notes: "Llegaré media hora tarde, disculpe las molestias",
};

const Ticket = () => {
	const [hovered, setHovered] = useState(false);
	const [imageLoaded, setImageLoaded] = useState(false);

	useEffect(() => {
		// Verificar cuando la imagen de fondo se ha cargado correctamente
		const img = new Image();
		img.onload = () => {
			setImageLoaded(true);
		};
		img.src = ticketExample.event.image.url;
	}, []);

	// Función para descargar como PDF
	const handleDownloadPDF = () => {
		const ticketContainer = document.getElementById("ticket-container");

		html2canvas(ticketContainer, {
			useCORS: true, // Necesario si la imagen proviene de un origen externo
			allowTaint: true, // Necesario para permitir que las imágenes externas se carguen
		}).then((canvas) => {
			const imgData = canvas.toDataURL("image/png");

			// Crear PDF usando jsPDF
			const pdf = new jsPDF("p", "px", [ticketContainer.offsetWidth, ticketContainer.offsetHeight]);
			const width = pdf.internal.pageSize.getWidth();
			const height = pdf.internal.pageSize.getHeight();

			pdf.addImage(imgData, "PNG", 0, 0, width, height);
			pdf.save("ticket.pdf");
		});
	};

	// Función para descargar como imagen
	const handleDownloadImage = () => {
		const ticketContainer = document.getElementById("ticket-container");

		html2canvas(ticketContainer, {
			useCORS: true, // Necesario si la imagen proviene de un origen externo
			allowTaint: true, // Necesario para permitir que las imágenes externas se carguen
		}).then((canvas) => {
			const imgData = canvas.toDataURL("image/png");

			// Crear un enlace temporal para la descarga de la imagen
			const downloadLink = document.createElement("a");
			downloadLink.href = imgData;
			downloadLink.download = "ticket.png";
			downloadLink.click();
		});
	};

	return (
		<Box sx={{ overflow: "hidden", position: "relative", background: "#EEE", zIndex: 1, py: 10 }}>
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='10%'
				sx={{
					background: "rgba(0, 0, 0, 0.9)",
					zIndex: 1,
				}}
			/>
			<Box
				id='ticket-container'
				style={{
					width: "600px",
					margin: "auto",
					padding: "25px",
					border: "4px solid #ccc",
					borderRadius: "4px",
					boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
					background: `rgba(255, 255, 255, 0.3)`, // Opacidad al fondo blanco
					backgroundImage: `url(${ticketExample.event.image.url})`,
					backgroundSize: "cover",
					backgroundPosition: "center",
					color: "#000",
					position: "relative",
					transition: "transform 0.3s ease", // Transición para la transformación
					transform: hovered ? "scale(1.05)" : "scale(1)", // Escala aumentada en hover
				}}
				onMouseEnter={() => setHovered(true)}
				onMouseLeave={() => setHovered(false)}
			>
				{/* Fondo oscuro semi-transparente sobre la imagen */}
				<Box
					sx={{
						position: "absolute",
						top: 0,
						left: 0,
						width: "100%",
						height: "100%",
						background: "rgba(255, 255, 255, 0.8)", // Gradiente transparente
						zIndex: 1,
					}}
				></Box>

				{/* Contenido del boleto */}
				<div style={{ zIndex: 2, position: "relative", textAlign: "center", margin: 5 }}>
					{/* Encabezado del boleto en una fila */}
					<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
						<img src='/icons/elcamino-negro.png' alt='Logo' style={{ width: "120px", height: "auto" }} />
						<div style={{ textAlign: "center" }}>
							<Typography variant='h6' sx={{ fontFamily: "arial" }}>
								<strong>BOLETO DE EVENTO</strong>
							</Typography>
							<Typography>{ticketExample.event.startDate.toLocaleDateString()}</Typography>
						</div>
					</div>
					{/* Detalles del evento */}
					<h2>{ticketExample.event.title}</h2>
					<br />
					<div style={{ marginBottom: "20px" }}>
						<p>
							<strong>Ubicación:</strong> {ticketExample.event.location.venue}
						</p>
						<p>{ticketExample.event.location.address}</p>
					</div>
					{/* Información del boleto */}
					<div style={{ marginBottom: "20px" }}>
						<p>
							<strong>Nombre:</strong> {ticketExample.info_customers[0].name}
						</p>
						<p>
							<strong>Cantidad de Boletos:</strong> {ticketExample.info_ticket.quantity}
						</p>
						<p>
							<strong>Precio Total:</strong> ${ticketExample.totalPrice}
						</p>
					</div>
					{/* Notas y código QR */}
					<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
						<p>
							<strong>Estatus:</strong> {ticketExample.status}
						</p>
						<img src='https://d1ih8jugeo2m5m.cloudfront.net/2022/06/QRCode-Generated-website-300x300.png' alt='Código QR' style={{ width: "80px", height: "80px" }} />
					</div>
				</div>
			</Box>
			<div style={{ textAlign: "center", marginTop: "30px" }}>
				<Button variant='contained' onClick={handleDownloadPDF}>
					Descargar Boleto como PDF
				</Button>{" "}
				<Button variant='contained' onClick={handleDownloadImage}>
					Descargar Boleto como Imagen
				</Button>
			</div>
		</Box>
	);
};

export default Ticket;
