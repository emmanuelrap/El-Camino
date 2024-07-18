import { useState } from "react";
import { Button, Dialog, DialogContent, DialogTitle, Typography, Box, IconButton, Divider, TextField, FormControl, Tooltip, Stack, Tabs, Tab, InputLabel, Select, MenuItem } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CancelIcon from "@mui/icons-material/Cancel";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import { toast } from "react-toastify";

const ModalEventoSeleccionado = ({ setImageModalOpen, imageModalOpen, selectedEvent }) => {
	const [cantidadBoletos, setCantidadBoletos] = useState(1);
	const [otroCantidad, setOtroCantidad] = useState(false);
	const [customCantidad, setCustomCantidad] = useState("");
	const [formData, setFormData] = useState({ nombre: "", telefono: "", correo: "" });
	const [formErrors, setFormErrors] = useState({ nombre: false, telefono: false, correo: false });
	const [tabIndex, setTabIndex] = useState(0);
	const [metodoPago, setMetodoPago] = useState("");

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

		setTabIndex(1); // Cambiar a la pestaña de pago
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

	const handleMetodoPagoChange = (metodo) => {
		setMetodoPago(metodo);
	};

	const totalBoletos = otroCantidad ? customCantidad : cantidadBoletos;
	const totalAPagar = totalBoletos * selectedEvent?.info_event.price;

	return (
		<Dialog
			PaperProps={{
				sx: {
					width: "90vw",
					maxWidth: "none",
					position: "relative",
					background: "#EEE",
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
				<Tabs value={tabIndex} onChange={() => {}} sx={{ mb: 1, mt: -1 }}>
					<Tab label='Detalles del Evento' />
					<Tab label='Pago' />
				</Tabs>
				{tabIndex === 0 && (
					<Box sx={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
						<Box sx={{ flex: "1.5", paddingRight: 1 }}>
							<img src={selectedEvent?.image.url} alt={selectedEvent?.title} style={{ width: "100%", height: "auto", borderRadius: "8px" }} />
						</Box>
						<Box sx={{ flex: "1", paddingLeft: 2, display: "flex", flexDirection: "column" }}>
							<Typography variant='h5' gutterBottom>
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
											Continuar
										</Button>
									</Box>
								)}
							</Box>
						</Box>
					</Box>
				)}
				{tabIndex === 1 && (
					<Box sx={{ display: "flex", flexDirection: "column", gap: 3, p: 2, borderRadius: 2, boxShadow: 3, backgroundColor: "#f5f5f5" }}>
						<Button variant='contained' color='secondary' onClick={() => setTabIndex(0)}>
							Regresar
						</Button>
						<Typography variant='h6' gutterBottom>
							Ingresa tus datos:
						</Typography>
						<Stack direction='row' spacing={2} sx={{ mb: 3 }}>
							<TextField
								fullWidth
								label='Nombre'
								name='nombre'
								value={formData.nombre}
								onChange={handleInputChange}
								error={formErrors.nombre}
								helperText={formErrors.nombre ? "Nombre obligatorio" : ""}
								variant='outlined'
							/>
							<TextField
								fullWidth
								label='Teléfono'
								name='telefono'
								value={formData.telefono}
								onChange={handleInputChange}
								error={formErrors.telefono}
								helperText={formErrors.telefono ? "Ingresa 10 dígitos" : ""}
								variant='outlined'
							/>
							<TextField
								fullWidth
								label='Correo Electrónico'
								name='correo'
								value={formData.correo}
								onChange={handleInputChange}
								error={formErrors.correo}
								helperText={formErrors.correo ? "Email no válido" : ""}
								variant='outlined'
							/>
						</Stack>

						<Typography variant='h6' color='primary' gutterBottom>
							Detalles de la Compra:
						</Typography>
						<Typography variant='body2' gutterBottom>
							<strong>Costo Unitario del Boleto:</strong> ${selectedEvent?.info_event.price}
						</Typography>
						<Typography variant='body2' gutterBottom>
							<strong>Cantidad de Boletos:</strong> {totalBoletos}
						</Typography>
						<Typography variant='body2' gutterBottom>
							<strong>Total a Pagar:</strong> ${totalAPagar}
						</Typography>
						<Typography variant='h6' gutterBottom>
							Método de Pago
						</Typography>
						<Box sx={{ display: "flex", justifyContent: "space-around", mb: 3 }}>
							<Button
								variant={metodoPago === "paypal" ? "contained" : "outlined"}
								color='primary'
								onClick={() => handleMetodoPagoChange("paypal")}
								sx={{ flex: 1, mr: 1, display: "flex", alignItems: "center", justifyContent: "center", p: 1 }}
							>
								<img src='https://www.paypalobjects.com/webstatic/en_US/i/buttons/checkout-logo-large.png' alt='PayPal' style={{ height: 24, marginRight: 8 }} />
								PayPal
							</Button>
							<Button
								variant={metodoPago === "tarjeta" ? "contained" : "outlined"}
								color='primary'
								onClick={() => handleMetodoPagoChange("tarjeta")}
								sx={{ flex: 1, ml: 1, display: "flex", alignItems: "center", justifyContent: "center", p: 1 }}
							>
								<CreditCardIcon />
								Tarjeta
							</Button>
						</Box>
						<Button variant='contained' color='primary' sx={{ alignSelf: "center", px: 4 }}>
							Proceder con el Pago
						</Button>
					</Box>
				)}
			</DialogContent>
		</Dialog>
	);
};

export default ModalEventoSeleccionado;
