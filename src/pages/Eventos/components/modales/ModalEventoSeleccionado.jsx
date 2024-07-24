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
import Diversity3Icon from "@mui/icons-material/Diversity3";
import PersonIcon from "@mui/icons-material/Person";
import { useAppContext } from "../../../../context/AppProvider";

const ModalEventoSeleccionado = ({ setImageModalOpen, imageModalOpen, selectedEvent }) => {
	const { setIsLoadingApp } = useAppContext();
	const navigate = useNavigate();
	const [cantidadBoletos, setCantidadBoletos] = useState(1);
	const [otroCantidad, setOtroCantidad] = useState(false);
	const [customCantidad, setCustomCantidad] = useState("");
	const [tabIndex, setTabIndex] = useState(0);
	const [metodoPago, setMetodoPago] = useState("");
	const [mainCostumer, setMainCostumer] = useState("");
	const [telephoneMainCostumer, setTelephoneMainCostumer] = useState("");
	const [emailMainCostumer, setEmailMainCostumer] = useState("");

	const [formData, setFormData] = useState([{ nombre: "", telefono: "", correo: "" }]); // Siempre inicializa con un boleto

	// Función para manejar cambios en los TextField del formulario de los asistentes
	const handleInputChange = (index, event) => {
		const { name, value } = event.target;
		let filteredValue;
		console.log("name", name);
		if (name == "nombre") filteredValue = value.replace(/[0-9]/g, "");
		if (name == "telefono") filteredValue = value.replace(/[^0-9]/g, "");
		if (name == "telefono" && value.length > 10) {
			return;
		}

		const newFormData = [...formData];
		newFormData[index] = { ...newFormData[index], [name]: filteredValue };
		setFormData(newFormData);
	};

	// Función para manejar el cambio en el select de cantidad de boletos
	const handleSelectChange = (event) => {
		const value = event.target.value;

		const newFormData = Array.from({ length: value }, () => ({ nombre: "", telefono: "", correo: "" }));
		setFormData(newFormData);
		setCantidadBoletos(value);
	};

	// Función para manejar la compra con tarjeta
	const handleComprarConTarjeta = async () => {
		const { nombre, telefono, correo } = formData[0]; // Tomar los datos del primer boleto para la compra

		// Validar que se haya ingresado un nombre para cada boleto
		let errors = false;
		formData.forEach((ticket, index) => {
			if (!ticket.nombre) {
				errors = true;
			}
		});

		if (errors) {
			toast.error("Debes ingresar los nombres de los Asistentes");
			return;
		}

		if (mainCostumer == "") {
			toast.error("Debes agregar el nombre del Comprador");
			return;
		}
		if (telephoneMainCostumer == "") {
			toast.error("Debes agregar un número Celular del Comprador");
			return;
		}

		if (telephoneMainCostumer.length != 10) {
			toast.error("El número celular es a 10 dígitos");
			return;
		}

		// Construir objeto para enviar la compra
		let values = {
			methodPurchase: "Tarjeta",
			event: selectedEvent,
			info_ticket: {
				mainCustomer: mainCostumer,
				telephoneMainCustomer: telephoneMainCostumer,
				emailMainCustomer: emailMainCostumer,
				quantity: cantidadBoletos,
				price: selectedEvent?.info_event.price,
			},
			totalPrice: selectedEvent?.info_event.price * cantidadBoletos,
			info_customers: formData.map((customer) => ({
				telephone: customer.telefono,
				email: customer.correo,
				name: customer.nombre,
			})),
		};

		try {
			const resp = await postPurchase(values);
			const compra = resp.data.data;
			if (resp.data.success) {
				const idBody = { id: compra._id };
				const session = await postSessionStripe(idBody);
				if (session.data.url) {
					window.location.href = session.data.url;
				}
				setIsLoadingApp(false);
			} else {
				toast.error("Hay un problema con el proceso de compra, intente más tarde");
				setIsLoadingApp(false);
			}
		} catch (error) {
			console.error("Error al crear la compra:", error);
			toast.error("Error al crear la compra, intente más tarde");
			setIsLoadingApp(false);
		}
	};

	// Función para manejar la compra con PayPal
	const handleComprarConPaypal = async () => {
		const { nombre, telefono, correo } = formData[0]; // Tomar los datos del primer boleto para la compra

		// Validar que se haya ingresado un nombre, teléfono válido y correo para el primer boleto
		const telefonoValido = /^[0-9]{10}$/.test(telefono);
		let errors = { nombre: !nombre, telefono: !telefono || !telefonoValido, correo: !correo };

		if (errors.nombre || errors.telefono || errors.correo) {
			toast.error("Por favor, corrige los errores en el formulario.");
			return;
		}

		// Construir objeto para enviar la compra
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
			info_customers: formData.map((customer) => ({
				telephone: customer.telefono,
				email: customer.correo,
				name: customer.nombre,
			})),
		};

		try {
			const resp = await postPurchase(values);
			const compra = resp.data.data;
			if (resp.data.success) {
				// Continuar con el proceso de pago con PayPal si es necesario
			} else {
				toast.error("Hay un problema con el proceso de compra, intente más tarde");
			}
		} catch (error) {
			console.error("Error al crear la compra:", error);
			toast.error("Error al crear la compra, intente más tarde");
		}
	};

	// Función para continuar al paso de pago
	const handleContinuar = () => {
		setTabIndex(1); // Cambiar a la pestaña de pago
	};

	// Función para cambiar el método de pago seleccionado
	const handleMetodoPagoChange = (metodo) => {
		setMetodoPago(metodo);
	};

	// Calcular el total de boletos y el total a pagar
	const totalBoletos = cantidadBoletos;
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
									{selectedEvent?.info_event.price === 0 ? (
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
											<strong>Costo por Boleto:</strong> ${selectedEvent?.info_event.price}
										</Typography>
									)}
								</Tooltip>
								<Divider sx={{ my: 2 }} />
								{selectedEvent?.info_event.price !== 0 && (
									<Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
										<FormControl sx={{ width: 120 }}>
											<TextField
												label='Cantidad'
												type='number'
												value={cantidadBoletos}
												onChange={(e) => {
													const value = parseInt(e.target.value, 10);
													setCantidadBoletos(value > 0 ? value : 1);
													setFormData(Array.from({ length: value > 0 ? value : 1 }, () => ({ nombre: "", telefono: "", correo: "" })));
												}}
												inputProps={{ min: 1 }}
											/>
										</FormControl>

										<Button variant='contained' color='primary' sx={{ width: "75%" }} onClick={handleContinuar}>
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
						<Divider sx={{ mb: 1 }}>
							<Chip label='Datos de la Compra' />
						</Divider>
						<Paper elevation={2} sx={{ padding: 2 }}>
							<TextField
								size='small'
								fullWidth
								label='Nombre Completo'
								name='nombre'
								value={mainCostumer}
								onChange={(e) => {
									const filteredValue = e.target.value.replace(/[0-9]/g, "");
									setMainCostumer(filteredValue);
								}}
								variant='outlined'
								sx={{ mb: 1 }}
							/>
							<Stack direction='row' spacing={1}>
								<TextField
									size='small'
									fullWidth
									label='Teléfono (10 dígitos)'
									name='telefono'
									value={telephoneMainCostumer}
									onChange={(e) => {
										if (e.target.value.length <= 10) {
											const filteredValue = e.target.value.replace(/[^0-9]/g, "");
											setTelephoneMainCostumer(filteredValue);
										}
									}}
									variant='outlined'
								/>
								<TextField size='small' fullWidth label='Correo Electrónico' name='correo' value={emailMainCostumer} onChange={(e) => setEmailMainCostumer(e.target.value)} variant='outlined' />
							</Stack>
						</Paper>
						<br />
						<Divider sx={{ mb: 1 }}>
							<Chip label='Datos de los Asistentes' />
						</Divider>
						{/* Mapeo de los inputs para cada boleto */}
						{formData.map((ticket, index) => (
							<Box key={index} sx={{ flexGrow: 1, paddingX: 3, mb: 1 }}>
								<Paper elevation={2} sx={{ padding: 2 }}>
									<Typography gutterBottom sx={{ fontWeight: "bold" }}>
										Boleto #{index + 1}
									</Typography>
									<TextField size='small' fullWidth label='Nombre Completo' name='nombre' value={ticket.nombre} onChange={(e) => handleInputChange(index, e)} variant='outlined' sx={{ mb: 1 }} />
									<Stack direction='row' spacing={1}>
										<TextField size='small' fullWidth label='Teléfono (10 dígitos)' name='telefono' value={ticket.telefono} onChange={(e) => handleInputChange(index, e)} variant='outlined' />
										<TextField size='small' fullWidth label='Correo Electrónico' name='correo' value={ticket.correo} onChange={(e) => handleInputChange(index, e)} variant='outlined' />
									</Stack>
								</Paper>
							</Box>
						))}
						<Divider sx={{ mb: 1, mt: 3 }}>
							<Chip label='Detalles de la compra' />
						</Divider>
						<Typography variant='body1' gutterBottom>
							Costo Unitario del Boleto:<strong> ${selectedEvent?.info_event.price}</strong>
						</Typography>
						<Typography variant='body1' gutterBottom sx={{ mt: -1 }}>
							Cantidad de Boletos: <strong>{totalBoletos}</strong>
						</Typography>
						<Typography variant='body1' gutterBottom sx={{ mt: -1 }}>
							Total a Pagar:<strong> ${totalAPagar}</strong>
						</Typography>
						<Divider sx={{ mb: 1 }}>
							<Chip label='Método de pago' />
						</Divider>
						<Stack direction={"column"} gap={1}>
							{/* <Button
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
							</Button> */}
							<Button
								sx={{ py: 1 }}
								variant={metodoPago === "tarjeta" ? "contained" : "outlined"}
								color='primary'
								onClick={() => {
									setIsLoadingApp(true);
									handleMetodoPagoChange("tarjeta");
									handleComprarConTarjeta();
								}}
							>
								<CreditCardIcon sx={{ mr: 1, mt: -0.3, width: 26, height: 26 }} />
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
