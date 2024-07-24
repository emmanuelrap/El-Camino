import React, { useEffect, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Box, Button } from "@mui/material";
import { getPurchases } from "../api/gets";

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
		const ticketContainer = document.getElementById("ticket-container");

		html2canvas(ticketContainer).then((canvas) => {
			const imgData = canvas.toDataURL("image/png");
			const pdf = new jsPDF();
			pdf.addImage(imgData, "PNG", 0, 0);
			pdf.save("ticket.pdf");
		});
	};

	// Verificamos si hay alguna compra disponible para renderizar
	const compra = compras.length > 0 ? compras[0] : null;

	return (
		<Box sx={{ overflow: "hidden", position: "relative", zIndex: 1, py: 10 }}>
			{compra && (
				<div
					id='ticket-container'
					style={{
						width: "800px",
						margin: "auto",
						padding: "20px",
						border: "1px solid #ccc",
						borderRadius: "10px",
						boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
						background: `rgba(255, 255, 255, 0.3)`, // Opacidad al fondo blanco
						backgroundImage: `url(${compra.event.image.url})`,
						backgroundSize: "cover",
						backgroundPosition: "center",
						color: "#000",
						position: "relative",
					}}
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
					<div style={{ zIndex: 2, position: "relative" }}>
						{/* Encabezado del boleto */}
						<div
							style={{
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								marginBottom: "20px",
							}}
						>
							<img src='/icons/icono2.png' alt='Logo' style={{ width: "100px", height: "auto" }} />
							<h2>{compra.event.title}</h2>
							<span>{new Date(compra.event.startDate).toLocaleDateString()}</span>
						</div>

						{/* Detalles del evento */}
						<div style={{ marginBottom: "20px" }}>
							<p>
								<strong>Ubicación:</strong> {compra.event.location.venue}
							</p>
							<p>{compra.event.location.address}</p>
						</div>

						{/* Información del boleto y clientes */}
						<div style={{ marginBottom: "20px" }}>
							<p>
								<strong>{compra.info_customers.length === 1 ? "Asistente" : "Asistentes"}</strong>
							</p>
							{compra.info_customers.map((customer, index) => (
								<div key={index}>
									<p>{customer.name}</p>
								</div>
							))}
							<br />
							<p>
								<strong>Cantidad de Boletos:</strong> {compra.info_ticket.quantity}
							</p>
							<p>
								<strong>Precio Total:</strong> ${compra.totalPrice}
							</p>
						</div>

						{/* Estado y código QR */}
						<div
							style={{
								marginBottom: "20px",
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
							}}
						>
							<p>
								<strong>Estado:</strong> {compra.status}
							</p>
							<img src='https://example.com/qr-code.png' alt='Código QR' style={{ width: "80px", height: "80px" }} />
						</div>
					</div>
				</div>
			)}

			<div style={{ textAlign: "center", marginTop: "30px" }}>
				<Button variant='contained' onClick={handleDownloadPDF}>
					Descargar Boleto
				</Button>
			</div>
		</Box>
	);
};

export default Ticket;
