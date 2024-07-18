import { useState } from "react";
import { Button, Dialog, DialogContent, DialogTitle, Typography, Box, IconButton, Divider, TextField, Select, MenuItem, FormControl, InputLabel, Tooltip, Stack } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CancelIcon from "@mui/icons-material/Cancel";
import { toast } from "react-toastify";
import React from "react";

const ModalEventoSeleccionado = ({ setImageModalOpen, imageModalOpen, selectedEvent }) => {
	const [cantidadBoletos, setCantidadBoletos] = useState(1);
	const [otroCantidad, setOtroCantidad] = useState(false);
	const [customCantidad, setCustomCantidad] = useState("");
	const [formData, setFormData] = useState({ nombre: "", telefono: "", correo: "" });
	const [formErrors, setFormErrors] = useState({ nombre: false, telefono: false, correo: false });

	const handleComprarBoletos = () => {
		const { nombre, telefono, correo } = formData;
		const telefonoValido = /^[0-9]{10}$/.test(telefono);
		const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

		let errors = { nombre: false, telefono: false, correo: false };

		if (!nombre) {
			errors.nombre = true;
		}
		if (!telefono || !telefonoValido) {
			errors.telefono = true;
		}
		if (!correo || !correoValido) {
			errors.correo = true;
		}

		if (errors.nombre || errors.telefono || errors.correo) {
			setFormErrors(errors);
			toast.error("Por favor, corrige los errores en el formulario");
			return;
		}

		const cantidad = otroCantidad ? customCantidad : cantidadBoletos;

		const values = {
			precio_boleto: selectedEvent?.info_event.price,
			cantidad_boletos: cantidadBoletos,
			evento: selectedEvent,
			total: selectedEvent?.info_event.price * cantidadBoletos,
			info_cliente: formData,
		};
		//llebar a pagar
		console.log("VALUES", values);
	};

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData({ ...formData, [name]: value });

		if (value !== "") {
			setFormErrors({ ...formErrors, [name]: false });
		}
	};

	const handleSelectChange = (event) => {
		const value = event.target.value;
		if (value === "Otro") {
			setOtroCantidad(true);
			setCantidadBoletos("");
		} else {
			setOtroCantidad(false);
			setCantidadBoletos(value);
		}
	};

	const totalBoletos = otroCantidad ? customCantidad : cantidadBoletos;
	const totalAPagar = totalBoletos * selectedEvent?.info_event.price;

	return (
		<Dialog
			PaperProps={{
				sx: {
					width: "90vw", // Ancho relativo al viewport
					maxWidth: "none", // Asegura que el ancho no esté limitado
					position: "relative", // Para posicionar el botón de cierre
				},
			}}
			open={imageModalOpen}
			onClose={() => setImageModalOpen(false)}
		>
			<DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#002e82", color: "white", height: 50 }}>
				<h3>{selectedEvent?.title}</h3>
				<IconButton edge='end' color='inherit' onClick={() => setImageModalOpen(false)} aria-label='close' sx={{ mt: -0.5, mr: -3, color: (theme) => theme.palette.grey[500] }}>
					<CancelIcon sx={{ fontSize: 35 }} />
				</IconButton>
			</DialogTitle>
			<DialogContent sx={{ mt: 1 }}>
				<Box sx={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
					<Box sx={{ flex: "1.5", paddingRight: 1 }}>
						<img src={selectedEvent?.image.url} alt={selectedEvent?.title} style={{ width: "100%", height: "auto", borderRadius: "8px" }} />
					</Box>
					<Box sx={{ flex: "1", paddingLeft: 2, display: "flex", flexDirection: "column" }}>
						<Typography variant='h6' gutterBottom>
							<strong>{selectedEvent?.subtitle}</strong>
						</Typography>
						<Typography variant='body1' gutterBottom>
							{selectedEvent?.description}
						</Typography>
						<Divider sx={{ my: 2 }} />
						<Box sx={{ display: "flex", flexDirection: "column", gap: 0 }}>
							<Typography variant='body2' color='textSecondary' gutterBottom>
								<strong>Fecha:</strong> {new Date(selectedEvent?.startDate).toLocaleString()}
							</Typography>
							<Typography variant='body2' color='textSecondary' gutterBottom>
								<strong>Lugar:</strong> {selectedEvent?.location.venue}, {selectedEvent?.location.address}
							</Typography>
							<Tooltip title='Costo por boleto.'>
								{selectedEvent?.info_event.price == 0 ? (
									<Typography variant='body2' color='textSecondary' gutterBottom>
										<strong>Cooperación:</strong> <span style={{ fontSize: "1.1rem", fontWeight: "bold", color: "green" }}>Acceso Gratuito</span>
									</Typography>
								) : (
									<Typography variant='body2' color='textSecondary' gutterBottom>
										<strong>Cooperación:</strong> ${selectedEvent?.info_event.price}
									</Typography>
								)}
							</Tooltip>
							<Divider sx={{ my: 2 }} />
							{selectedEvent?.info_event.price !== 0 && (
								<>
									<h4>Ingresa tus datos:</h4>
									<Stack direction={"row"} sx={{ my: 2 }}>
										<TextField
											sx={{ width: 150, mr: 1 }}
											label='Nombre'
											name='nombre'
											value={formData.nombre}
											onChange={handleInputChange}
											error={formErrors.nombre}
											helperText={formErrors.nombre ? "Nombre obligatorio" : ""}
											variant='outlined'
										/>
										<TextField
											sx={{ width: 100, mr: 1 }}
											label='Telefono'
											name='telefono'
											value={formData.telefono}
											onChange={handleInputChange}
											error={formErrors.telefono}
											helperText={formErrors.telefono ? "Ingresa 10 dígitos" : ""}
											variant='outlined'
										/>
										<TextField
											sx={{ width: 150, mr: 1 }}
											label='Correo Electrónico'
											name='correo'
											value={formData.correo}
											onChange={handleInputChange}
											error={formErrors.correo}
											helperText={formErrors.correo ? "Email no válido" : ""}
											variant='outlined'
										/>
									</Stack>

									<Typography variant='h6' color='primary' gutterBottom sx={{ mb: 1 }}>
										Total a pagar:<strong> ${totalAPagar}</strong>
									</Typography>
								</>
							)}

							{selectedEvent?.info_event.price == 0 ? (
								<Typography variant='h5' color='textSecondary' sx={{ textAlign: "center", mt: 1 }}>
									No es necesario la compra de boletos.
								</Typography>
							) : (
								<Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
									<FormControl sx={{ width: 120 }}>
										<InputLabel>Cantidad</InputLabel>
										<Select value={cantidadBoletos} onChange={handleSelectChange} label='Cantidad de Boletos'>
											{Array.from({ length: 5 }, (_, i) => i + 1).map((num) => (
												<MenuItem key={num} value={num}>
													{num}
												</MenuItem>
											))}
											<MenuItem value='Otro'>Otro</MenuItem>
										</Select>
									</FormControl>
									{otroCantidad && (
										<TextField
											sx={{ width: 120 }}
											label='Especificar'
											type='number'
											value={customCantidad}
											onChange={(e) => setCustomCantidad(e.target.value)}
											InputProps={{ inputProps: { min: 1 } }}
											variant='outlined'
										/>
									)}
									<Button variant='contained' color='primary' sx={{ width: cantidadBoletos == "Otro" ? "50%" : "75%" }} onClick={handleComprarBoletos}>
										Comprar Boletos
									</Button>
								</Box>
							)}
						</Box>
					</Box>
				</Box>
			</DialogContent>
		</Dialog>
	);
};

export default ModalEventoSeleccionado;
