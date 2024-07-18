import React, { useEffect, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Box, Button, Chip, Grid, Typography } from "@mui/material";
import { getPurchases } from "../api/gets";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const Ticket = () => {
	const [compras, setCompras] = useState([]);

	useEffect(() => {
		async function fetchData() {
			try {
				const comprasData = await getPurchases();
				setCompras(comprasData);
			} catch (error) {
				console.error("Error fetching purchases:", error);
			}
		}

		fetchData();
	}, []);

	// Función para descargar como PDF
	const handleDownloadPDF = () => {
		const pdf = new jsPDF();
		const pageWidth = pdf.internal.pageSize.getWidth();
		const pageHeight = pdf.internal.pageSize.getHeight();
		const margin = 20;
		const ticketHeight = 90;
		const additionalText1 = ["Este es su boleto personal.", "Presente esta página en el evento o, en su defecto, el archivo PDF desde su celular."];
		const additionalText2 = [
			"Se imprime un boleto por página.",
			"Debe tener el mismo número de páginas que asistentes al evento.",
			"Asegúrese de que cada asistente tenga su página(boleto) de manera física o digital",
		];
		const promises = compras.flatMap((compra, compraIndex) =>
			compra.info_customers.map((customer, customerIndex) => {
				const ticketContainer = document.getElementById(`ticket-container-${customerIndex}`);
				return html2canvas(ticketContainer).then((canvas) => {
					const imgData = canvas.toDataURL("image/png");
					pdf.addImage(imgData, "PNG", margin, margin, pageWidth - 2 * margin, ticketHeight);

					// Agregar textos adicionales debajo del boleto
					pdf.setFontSize(12);
					pdf.setTextColor(0, 0, 255);
					pdf.text(additionalText1, margin, margin + ticketHeight + 10);
					pdf.setFontSize(13);
					pdf.setTextColor(0, 0, 0);
					pdf.text(additionalText2, margin, margin + ticketHeight + 50);
					pdf.text(
						`Boleto ${compraIndex * compra.info_customers.length + customerIndex + 1} de ${compras.reduce((total, currentCompra) => total + currentCompra.info_customers.length, 0)}`,
						pageWidth - margin - 40,
						pageHeight - margin
					);

					// Añadir nueva página si no es el último ticket
					if (customerIndex < compra.info_customers.length - 1 || compraIndex < compras.length - 1) {
						pdf.addPage();
					}
				});
			})
		);

		Promise.all(promises).then(() => {
			pdf.save("tickets.pdf");
		});
	};

	// Verificamos si hay alguna compra disponible para renderizar
	const compra = compras.length > 0 ? compras[0] : null;

	return (
		<Box sx={{ overflow: "hidden", position: "relative", zIndex: 1, py: 10, background: "white" }}>
			<Box
				position='absolute'
				top='0'
				left='0'
				width='100%'
				height='4.5%'
				sx={{
					background: "rgba(0, 0, 0, 0.9)",
					zIndex: 1,
				}}
			/>
			{compra &&
				compra.info_customers.map((customer, index) => (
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
							<img src='/icons/icono2.png' alt='Logo' style={{ width: "200px", height: "auto", margin: "auto", marginTop: "-18px", marginBottom: "-12px" }} />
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
										<strong>Orden:</strong> ORD-00000001 | Carlos Zambrano Cortez
									</p>
									<p style={{ marginTop: "8px" }}>
										<strong>Estatus:</strong> <Chip label={compra.status === "PENDIENTE" ? "Pendiente" : "Pagado"} color={compra.status === "PENDIENTE" ? "error" : "success"} variant='outlined' />
									</p>
								</div>
							</Grid>

							{/* QR Code y Precio */}
							<Grid item xs={4} style={{ padding: "10px", background: "#fff", borderTopRightRadius: "10px" }}>
								<div style={{ textAlign: "center" }}>
									<Typography variant='h4' sx={{ fontWeight: "bold", fontSize: "35px", mb: -2 }}>
										${compra.info_ticket.price}
										.00
									</Typography>
								</div>
								<br />
								<div style={{ textAlign: "center" }}>
									<img src='images/qr.png' alt='Código QR' style={{ width: "110px", height: "110px" }} />
									<Typography sx={{ mt: -1 }}>00000001-{index + 1}</Typography>
								</div>

								<div style={{ marginTop: "4px" }}>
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
