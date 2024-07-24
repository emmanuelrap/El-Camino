import { useState } from "react";
import {
	Button,
	Dialog,
	DialogContent,
	DialogTitle,
	Typography,
	Box,
	IconButton,
	Divider,
	TextField,
	FormControl,
	Tooltip,
	Stack,
	Tabs,
	Tab,
	InputLabel,
	Select,
	MenuItem,
	Chip,
	Paper,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import { toast } from "react-toastify";
import { postPurchase, postSessionStripe } from "../../../../api/posts";
import { useNavigate } from "react-router-dom";

const ModalEventoSeleccionado = ({ setImageModalOpen, imageModalOpen, selectedEvent }) => {
	const navigate = useNavigate();
	const [cantidadBoletos, setCantidadBoletos] = useState(1);
	const [otroCantidad, setOtroCantidad] = useState(false);
	const [customCantidad, setCustomCantidad] = useState("");
	const [tabIndex, setTabIndex] = useState(0);
	const [metodoPago, setMetodoPago] = useState("");
	const [mainCostumer, setMainCostumer] = useState("");
	const [telephoneMainCostumer, setTelephoneMainCostumer] = useState("");
	const [emailMainCostumer, setEmailMainCostumer] = useState("");

	const [formData, setFormData] = useState({
		nombre: "",
		telefono: "",
		correo: "",
	});

	// Función para manejar cambios en los TextField
	const handleInputChange = (index, event) => {
		const { name, value } = event.target;
		setFormData((prevState) => {
			const newState = [...prevState];
			newState[index] = { ...newState[index], [name]: value };
			return newState;
		});
	};

	const [formErrors, setFormErrors] = useState({
		nombre: false,
		telefono: false,
		correo: false,
	});
	const handleSelectChange = (event) => {
		const value = event.target.value;
		if (value === "Otro") {
			setOtroCantidad(true);
			setCantidadBoletos("");
		} else {
			setOtroCantidad(false);
			let newFormData = [];
			for (let i = 0; i < value; i++) {
				let data = { nombre: "", telefono: "", correo: "" };
				newFormData.push(data);
			}

			setFormData(newFormData);
			setCantidadBoletos(value);
		}
	};

	const handleComprarConTarjeta = async () => {
		//1. CREAR LA COMPRA
		let errors = false;
		formData.forEach((ticket, index) => {
			const { nombre, telefono } = ticket;
			// 	const telefonoValido = /^[0-9]{10}$/.test(telefono);
			// 	if (!nombre || !telefono || !telefonoValido) {

			// 			errors = true;
			// 			setFormErrors((prevErrors) => ({
			// 				...prevErrors,
			// 				[index]: {
			// 					nombre: !nombre,
			// 					telefono: !telefono || !telefonoValido,
			// 				},
			// 			}));
			// 		}
			// });

			if (!nombre) {
				errors = true;
			}
		});

		if (errors) {
			toast.error("Debes ingresar un nombre por boleto.");
			return;
		}

		let values = {
			methodPurchase: "Tarjeta",
			event: selectedEvent,
			info_ticket: {
				quantity: cantidadBoletos,
				price: selectedEvent?.info_event.price,
			},
			totalPrice: selectedEvent?.info_event.price * cantidadBoletos,
			info_customers: formData.map((ticket) => ({
				telephone: ticket.telefono,
				email: ticket.correo,
				name: ticket.nombre,
			})),
		};

		const resp = await postPurchase(values);
		const compra = resp.data.data;
		if (resp.data.success) {
			//2.HACER EL PROCESO DE PAGO
			const idBody = { id: compra._id };
			const session = await postSessionStripe(idBody);
			console.log("session", session);
			if (session.data.url) {
				window.location.href = session.data.url;
			}
		} else {
			toast.error("Hay un problema con el proceso de compra, intente más tarde");
			console.log("resp", resp);
		}
	};

	const handleComprarConPaypal = async () => {
		//1. CREAR LA COMPRA
		const { nombre, telefono } = formData;
		const telefonoValido = /^[0-9]{10}$/.test(telefono);
		let errors = { nombre: false, telefono: false };
		if (!nombre) {
			errors.nombre = true;
		}
		if (!telefono || !telefonoValido) {
			errors.telefono = true;
		}

		if (errors.nombre || errors.telefono) {
			setFormErrors(errors);
			toast.error("Por favor, corrige los errores en el formulario.");
			return;
		}

		let values = {
			methodPurchase: "PayPal",
			event: selectedEvent,
			info_ticket: {
				mainCustomer: mainCostumer,
				telephoneMainCustomer: telephoneMainCostumer,
				emailMainCustomer: emailMainCostumer,
				quantity: cantidadBoletos,
				price: selectedEvent?.info_event.price,
			},
			totalPrice: selectedEvent?.info_event.price * cantidadBoletos,
			info_customers: {
				telephone: formData.telefono,
				email: formData.correo,
				name: formData.nombre,
			},
		};

		const resp = await postPurchase(values);
		const compra = resp.data.data;
		if (resp.data.success) {
			//2.HACER EL PROCESO DE PAGO
		} else {
			toast.error("Hay un problema con el proceso de compra, intente mas tarde");
			console.log("resp", resp);
		}
	};

	const handleContinuar = () => {
		setTabIndex(1); // Cambiar a la pestaña de pago
	};

	const handleMetodoPagoChange = (metodo) => {
		setMetodoPago(metodo);
	};

	const totalBoletos = otroCantidad ? customCantidad : cantidadBoletos;
	const totalAPagar = totalBoletos * selectedEvent?.info_event?.price;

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
			<DialogTitle
				sx={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					background: "#002e82",
					color: "white",
					height: 50,
				}}
			>
				<h3>{selectedEvent?.title}</h3>
				<IconButton
					edge='end'
					color='inherit'
					onClick={() => setImageModalOpen(false)}
					aria-label='close'
					sx={{
						mt: -0.5,
						mr: -3,
						color: (theme) => theme.palette.grey[500],
					}}
				>
					<CloseIcon sx={{ fontSize: 35 }} />
				</IconButton>
			</DialogTitle>
			<DialogContent sx={{ mt: 1 }}>
				<Tabs value={tabIndex} onChange={(event, newValue) => setTabIndex(newValue)} sx={{ mb: 1, mt: -1 }}>
					<Tab label='Detalles del Evento' />
					{selectedEvent?.info_event?.price && <Tab label='Comprar Boletos' />}
				</Tabs>
				{tabIndex === 0 && (
					<Box sx={{ display: "flex", flexDirection: "row" }}>
						<Box sx={{ flex: "1.5", paddingRight: 1 }}>
							<img
								src={selectedEvent?.image.url}
								alt={selectedEvent?.title}
								style={{
									width: "100%",
									height: "auto",
									borderRadius: "8px",
								}}
							/>
						</Box>
						<Box
							sx={{
								flex: "1",
								paddingLeft: 2,
								display: "flex",
								flexDirection: "column",
							}}
						>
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
											<strong>Cooperación:</strong>{" "}
											<span
												style={{
													fontSize: "1.1rem",
													fontWeight: "bold",
													color: "green",
												}}
											>
												Acceso Gratuito
											</span>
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
										<Button variant='contained' color='primary' sx={{ width: cantidadBoletos == "Otro" ? "50%" : "75%" }} onClick={handleContinuar}>
											Continuar
										</Button>
									</Box>
								)}
							</Box>
						</Box>
					</Box>
				)}
				{tabIndex === 1 && (
					<Box
						sx={{
							display: "flex",
							flexDirection: "column",
							gap: 1,
							maxWidth: 500,
							m: "auto",
							p: 3,
							borderRadius: 2,
							boxShadow: 3,
							backgroundColor: "#f5f5f5",
						}}
					>
						{" "}
						{/* ======  F O R M U L A R I O  ======== */}
						<Divider sx={{ mb: 1 }}>
							<Chip label='Datos del Comprador' />
						</Divider>
						<Paper elevation={3} sx={{ padding: 2 }}>
							<TextField size='small' fullWidth label='Nombre Completo' name='nombre' value={mainCostumer} onChange={(e) => setMainCostumer(e.target.value)} variant='outlined' sx={{ mb: 1 }} />
							<Stack direction='row' spacing={1}>
								<TextField size='small' fullWidth label='Teléfono' name='telefono' value={telephoneMainCostumer} onChange={(e) => setTelephoneMainCostumer(e.target.value)} variant='outlined' />
								<TextField size='small' fullWidth label='Correo Electrónico' name='correo' value={emailMainCostumer} onChange={(e) => setEmailMainCostumer(e.target.value)} variant='outlined' />
							</Stack>
						</Paper>
						<br />
						<Divider sx={{ mb: 1 }}>
							<Chip label='Datos de los Asistentes' />
						</Divider>
						{/* Input mapeables */}
						{Array.from({ length: cantidadBoletos }, (_, index) => (
							<>
								<Box key={index} sx={{ flexGrow: 1, padding: 2 }}>
									<Paper elevation={3} sx={{ padding: 2 }}>
										<Typography gutterBottom sx={{ fontWeight: "bold" }}>
											Boleto #{index + 1}
										</Typography>
										<TextField
											size='small'
											fullWidth
											label='Nombre Completo'
											name='nombre'
											value={formData[index]?.nombre}
											onChange={(e) => handleInputChange(index, e)}
											variant='outlined'
											sx={{ mb: 1 }}
										/>
										<Stack direction='row' spacing={1}>
											<TextField size='small' fullWidth label='Teléfono' name='telefono' value={formData[index]?.telefono} onChange={(e) => handleInputChange(index, e)} variant='outlined' />
											<TextField size='small' fullWidth label='Correo Electrónico' name='correo' value={formData[index]?.correo} onChange={(e) => handleInputChange(index, e)} variant='outlined' />
										</Stack>
									</Paper>
								</Box>
							</>
						))}
						<Divider sx={{ mb: 1 }}>
							<Chip label='Detalles de la compra' />
						</Divider>
						<Typography variant='body2' gutterBottom>
							<strong>Costo Unitario del Boleto:</strong> ${selectedEvent?.info_event.price}
						</Typography>
						<Typography variant='body2' gutterBottom>
							<strong>Cantidad de Boletos:</strong> {totalBoletos}
						</Typography>
						<Typography variant='body2' gutterBottom>
							<strong>Total a Pagar:</strong> ${totalAPagar}
						</Typography>
						<Divider sx={{ mb: 1 }}>
							<Chip label='Método de pago' />
						</Divider>
						<Stack direction={"column"} gap={1}>
							<Button
								variant={metodoPago === "paypal" ? "contained" : "outlined"}
								sx={{ py: 1 }}
								color='primary'
								onClick={() => {
									handleMetodoPagoChange("paypal");
									handleComprarConPaypal();
								}}
							>
								<img
									src='https://www.paypalobjects.com/webstatic/en_US/i/buttons/checkout-logo-large.png'
									alt='PayPal'
									style={{
										height: 25,
										m: 0,
										p: 0,
									}}
								/>
							</Button>
							<Button
								sx={{ py: 1 }}
								variant={metodoPago === "tarjeta" ? "contained" : "outlined"}
								color='primary'
								onClick={() => {
									handleMetodoPagoChange("tarjeta");
									handleComprarConTarjeta();
								}}
							>
								<CreditCardIcon sx={{ mr: 1 }} />
								Tarjeta
							</Button>
						</Stack>
					</Box>
				)}
			</DialogContent>
		</Dialog>
	);
};

export default ModalEventoSeleccionado;
