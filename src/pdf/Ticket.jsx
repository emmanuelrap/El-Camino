import React, { useEffect, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Box, Button, Chip, Grid, Typography } from "@mui/material";
import { getPurchase, getPurchases } from "../api/gets";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import { useParams } from "react-router-dom";

import { useAppContext } from "../context/AppProvider";

const Ticket = () => {
	const { setIsLoadingApp } = useAppContext();
	const [compras, setCompras] = useState([]);
	const [compra, setCompra] = useState(null);
	const { restOfUrl } = useParams(); // Obtener el parámetro dinámico de la URL

	useEffect(() => {
		setIsLoadingApp(true);
		async function fetchData() {
			try {
				const comprasData = await getPurchases();
				const compra = await getPurchase(restOfUrl);
				console.log(" compra", compra);
				setCompra(compra);
				setCompras(comprasData);
				setIsLoadingApp(false);
			} catch (error) {
				console.error("Error fetching purchases:", error);
			}
		}

		// Aquí puedes usar 'restOfUrl' como necesites en tu lógica
		console.log("El texto después de /tickets/ es:", restOfUrl);

		fetchData();
	}, [restOfUrl]);

	// Función para descargar como PDF
	const handleDownloadPDF = async () => {
		const pdf = new jsPDF();
		const pageWidth = pdf.internal.pageSize.getWidth();
		const pageHeight = pdf.internal.pageSize.getHeight();
		const margin = 20;
		const ticketHeight = 90;
		const additionalText1 = ["Este es su boleto personal.", "Presente esta página en el evento o, en su defecto, el archivo PDF desde su celular."];
		const additionalText2 = [
			"Se imprime un boleto por página.",
			"Debe tener el mismo número de páginas que asistentes al evento.",
			"Asegúrese de que cada asistente tenga su página (boleto) de manera física o digital",
		];

		for (const [customerIndex, customer] of compra.info_customers.entries()) {
			const ticketContainer = document.getElementById(`ticket-container-${customerIndex}`);
			const canvas = await html2canvas(ticketContainer);
			const imgData = canvas.toDataURL("image/png");
			pdf.addImage(imgData, "PNG", margin, margin, pageWidth - 2 * margin, ticketHeight);

			// Agregar textos adicionales debajo del boleto
			pdf.setFontSize(12);
			pdf.setTextColor(0, 0, 255);
			pdf.text(additionalText1, margin, margin + ticketHeight + 10);
			pdf.setFontSize(13);
			pdf.setTextColor(0, 0, 0);
			pdf.text(additionalText2, margin, margin + ticketHeight + 25);
			pdf.text(`Boleto ${customerIndex + 1} de ${compra.info_customers.length}`, pageWidth - margin - 40, pageHeight - margin);

			// Añadir nueva página si no es el último ticket
			if (customerIndex < compra.info_customers.length - 1) {
				pdf.addPage();
			}
		}

		pdf.save("tickets.pdf");
	};

	return (
		<Box sx={{ overflow: "hidden", position: "relative", zIndex: 1, pt: 15, pb: 10, background: "white" }}>
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='6.5%'
				sx={{
					background: "rgba(0, 0, 0, 0.9)",
					zIndex: 1,
				}}
			/>
			{compra?.info_customers.map((customer, index) => (
				<Box
					id={`ticket-container-${index}`}
					key={index}
					style={{
						width: "700px",
						margin: "auto",
						border: "3px solid #ccc",
						boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
						position: "relative",
						marginBottom: "50px",
					}}
				>
					{/* Encabezado del boleto */}
					<Box
						sx={{
							display: "flex",
							textAlign: "center",
							background: "#002e82",
						}}
					>
						<img src='/icons/icono2.png' alt='Logo' style={{ width: "200px", height: "auto", margin: "auto", marginTop: "-16px", marginBottom: "-12px" }} />
					</Box>

					{/* Contenido del boleto */}
					<Grid container>
						<Grid item xs={8} sx={{ px: 2, pt: 1, background: "#f1f1f1", borderRight: 1, borderColor: "#CCC" }}>
							<h1 style={{ fontSize: "26px", lineHeight: 1 }}>{compra.event.title}</h1>
							<Typography variant='h6' sx={{ fontSize: "16px", color: "#999" }}>
								Costo por boleto: ${compra.info_ticket.price}.00
							</Typography>
							<p style={{ fontWeight: "bold", marginTop: "8px", fontSize: "16px" }}>
								{new Date(compra.event.startDate).toLocaleDateString("es-ES", {
									weekday: "long",
									year: "numeric",
									month: "long",
									day: "numeric",
									hour: "numeric",
									minute: "numeric",
									hour12: true,
								})}
							</p>

							<p style={{ fontSize: "14px" }}>
								{compra.event.location.venue}, {compra.event.location.address}
							</p>

							<br />

							{/* Información del boleto y clientes */}
							<div style={{ marginBottom: "20px" }}>
								<p>
									<strong>Asistente:</strong>
								</p>
								<p style={{ marginLeft: "26px", fontSize: "14px" }}>{customer.name}</p>
							</div>

							{/* Estado de la compra */}
							<div style={{ marginBottom: "20px" }}>
								<p>
									<strong>Compra:</strong> #{compra.idPurchase} | {compra.info_ticket.mainCustomer}
								</p>
								<p style={{ marginTop: "8px" }}>
									<strong>Estatus:</strong> <Chip label={compra.status === "PENDIENTE" ? "Pendiente" : "Pagado"} color={compra.status === "PENDIENTE" ? "error" : "success"} variant='outlined' />
								</p>
							</div>
						</Grid>

						{/* QR Code y Precio */}
						<Grid item xs={4} style={{ background: "#fff", borderTopRightRadius: "10px", padding: "10px" }}>
							<div style={{ textAlign: "center" }}>
								<Typography variant='h4' sx={{ fontWeight: "bold", fontSize: "35px", mb: -2 }}>
									${compra.info_ticket.price}
									.00
								</Typography>
							</div>
							<br />
							<div style={{ textAlign: "center" }}>
								{/* <img src='images/qr.png' alt='Código QR' style={{ width: "100px", height: "100px", marginTop: "8px" }} /> */}
								<img src={compra?.event.image.url} alt='Código QR' style={{ width: "auto", height: "100px", marginBottom: "4px", marginTop: "8px", borderRadius: "8px" }} />
								<Typography sx={{ mt: -1 }}>{customer.idTicket}</Typography>
							</div>

							<div style={{ marginTop: "16px" }}>
								<p>
									<strong>Contáctanos</strong>
								</p>
								<p style={{ fontSize: "12px" }}>
									<PhoneIcon sx={{ color: "#e2b753", height: 18, mb: -0.2 }} />
									+569 4687 1854
								</p>
								<p style={{ fontSize: "12px" }}>
									<EmailIcon sx={{ color: "#e2b753", height: 18, mb: -0.6 }} />
									ielcamino.oficial@gmail.com
								</p>
							</div>
						</Grid>
					</Grid>
				</Box>
			))}

			{/* Botón para descargar el PDF */}
			<div style={{ textAlign: "center", marginTop: "30px" }}>
				<Button variant='contained' onClick={handleDownloadPDF} sx={{ py: 2, width: "400px", mt: 3 }}>
					{compra?.info_customers.length == 1 ? " Descargar Boleto" : "Descargar Boletos"}
				</Button>
			</div>
		</Box>
	);
};

export default Ticket;
