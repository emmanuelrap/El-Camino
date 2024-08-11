import { useEffect, useMemo, useState } from "react";
import { Avatar, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, MenuItem, Select, Stack, TextField, Tooltip, Typography } from "@mui/material";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import { getEvents, getPurchases } from "../../../../api/gets";
import { updateEvent } from "../../../../api/updates";
import { postEvent } from "../../../../api/posts";
import { MRT_EditActionButtons, MaterialReactTable, useMaterialReactTable } from "material-react-table";
import { ToastContainer, toast } from "react-toastify";
import { deleteEvent } from "../../../../api/deletes";
import Swal from "sweetalert2";
import { CloudUpload } from "@mui/icons-material";

import { v4 as genID } from "uuid";
import appFirebase from "../../../../../credencialesFireStore";
import { useAppContext } from "../../../../context/AppProvider";
import { getStorage, ref, deleteObject, uploadBytes, getDownloadURL } from "firebase/storage";

const Example = ({ setProductSelected }) => {
	const { setIsLoadingApp } = useAppContext();
	const storage = getStorage(appFirebase);
	const [validationErrors, setValidationErrors] = useState({});
	const [isLoadingUsers, setIsLoadingUsers] = useState(true);
	const [isUpdateData, setIsUpdateData] = useState(false);
	const [compras, setCompras] = useState([]);
	const [reload, setReload] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [dataSelected, setDataSelected] = useState(null);
	const [isUpdate, setIsUpdate] = useState(false);
	const [imageModalOpen, setImageModalOpen] = useState(false);
	const [selectedImage, setSelectedImage] = useState(null);
	const [eventos, setEventos] = useState([]);

	const [formData, setFormData] = useState({
		event: null,
		title: "",
		info_ticket: {
			quantity: 1,
			price: 0,
		},
		totalPrice: 0,
		status: "",
		info_customers: [
			{
				telephone: "",
				email: "",
				name: "",
			},
		],
	});

	useEffect(() => {
		console.log("formData", formData);
	}, [formData]);

	useEffect(() => {
		async function fetchData() {
			const compras = await getPurchases();
			setCompras(compras);
			const eventos = await getEvents();
			setEventos(eventos);
			setIsLoadingUsers(false);
		}

		fetchData();
	}, [reload]);

	// ===== I M A G E N  ======
	const handleSubirImagen = async (file) => {
		try {
			const dataImgUp = await uploadImageFirestore(file);
			// barberSelected.imagenes.push(dataImgUp);
			// const newValues = { imagenes: barberSelected.imagenes };
			// await updateBarber(newValues, barberSelected._id);
			setFormData({ ...formData, image: dataImgUp });
			toast.success("Imagen Guardada.");
		} catch (error) {
			toast.error("Error al subir imagen.");
			console.error(error);
		}
	};

	// Función para eliminar una imagen de Firebase Storage
	const deleteImageFirestore = async (path) => {
		try {
			const storage = getStorage();
			const refArchivo = ref(storage, path);

			// Eliminar imagen de Firestore
			await deleteObject(refArchivo);
			toast.info("Imagen Anterior Eliminada.");
		} catch (error) {
			console.error("Error en: deleteImageFirestore()", error);
			toast.error("Imagen Anterior NO  Eliminada.");
			throw new Error("Error al eliminar la imagen de Firebase Storage");
		}
	};

	const handleSelectChange = (event) => {
		const value = event.target.value;

		setFormData({ ...formData, event: value });
	};

	const columns = useMemo(
		() => [
			{
				accessorKey: "event",
				header: "Evento",
				Cell: ({ cell }) => {
					const event = cell.getValue();
					return (
						<Stack direction='row' alignItems='center' justifyContent='left'>
							<Avatar
								sx={{
									width: 50,
									height: 40,
									borderRadius: 1,
									border: 1,
									transition: "transform 0.25s",
									"&:hover": {
										transform: "scale(1.05)",
										cursor: "pointer",
									},
								}}
								src={event.image.url}
								onClick={() => {
									setSelectedImage(event.image.url);
									setImageModalOpen(true);
								}}
							/>
							<Typography sx={{ ml: 1 }}>{event.title}</Typography>
						</Stack>
					);
				},
				muiEditTextFieldProps: {
					required: true,
				},
				size: 260,
			},
			{
				accessorKey: "status",
				header: "Estatus",
				size: 50,
			},
			{
				accessorKey: "info_ticket.quantity",
				header: "Boletos",
				size: 50,
			},
			{
				accessorKey: "info_customers",
				header: "Nombres",
				size: 150,
				Cell: ({ cell }) => {
					const info = cell.getValue();

					return (
						<>
							{info.map((customer, index) => (
								<Typography key={index}>{customer.name}</Typography>
							))}
						</>
					);
				},
			},

			{
				accessorKey: "info_ticket.price",
				header: "Precio c/u",
				size: 50,
				Cell: ({ cell }) => {
					const price = cell.getValue();
					return <Typography>${price} </Typography>;
				},
			},

			{
				accessorKey: "totalPrice",
				header: "Total",
				size: 50,
				Cell: ({ cell }) => {
					const price = cell.getValue();
					return <Typography>${price} </Typography>;
				},
			},
			{
				accessorKey: "info_customers",
				header: "E-mails",
				size: 150,
				Cell: ({ cell }) => {
					const info = cell.getValue();

					return (
						<>
							{info.map((customer, index) => (
								<Typography key={index}>{customer.email}</Typography>
							))}
						</>
					);
				},
			},

			{
				accessorKey: "info_customers",
				header: "Teléfonos",
				size: 150,
				Cell: ({ cell }) => {
					const info = cell.getValue();

					return (
						<>
							{info.map((customer, index) => (
								<Typography key={index}>{customer.telephone}</Typography>
							))}
						</>
					);
				},
			},
			{
				accessorKey: "purchaseDate",
				header: "Fecha de Compra",
				size: 50,
				Cell: ({ cell }) => {
					const date = new Date(cell.getValue());
					return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
				},
				muiEditTextFieldProps: {
					required: true,
				},
			},
		],
		[validationErrors]
	);

	const handleImageUpload = (e) => {
		setIsLoadingApp(true);
		//Eliminar imagen si se va a reemplazar...
		if (formData.image) {
			const pathImg = formData.image.path;
			deleteImageFirestore(pathImg)
				.then(() => {
					toast.info("Imagen Anterior Eliminada 2.");
				})
				.catch((error) => {
					toast.error("Error al Eliminar Imagen Anterior 2.");
				});
		}
		//Subir imagen...
		const archivo = e.target.files[0];
		if (archivo && archivo.type.startsWith("image/")) {
			handleSubirImagen(archivo);
		} else {
			toast.warning("Por favor sube una imagen");
		}
		setIsLoadingApp(false);
	};

	const handleCloseModal = () => {
		setModalOpen(false);
		setDataSelected(null);
		setFormData({
			event: null,
			title: "",
			info_ticket: {
				quantity: "",
				price: 0,
			},
			totalPrice: 0,
			status: "",
			info_customers: [
				{
					telephone: "",
					email: "",
					name: "",
				},
			],
		});
	};

	//Elimina la imagen si subió
	const handleCancelModal = () => {
		setModalOpen(false);
		setDataSelected(null);
		setFormData({
			eventId: null,
			title: "",
			info_ticket: {
				quantity: "",
				price: 0,
			},
			totalPrice: 0,
			status: "",
			info_customers: [
				{
					telephone: "",
					email: "",
					name: "",
				},
			],
		});

		if (!isUpdate) {
			if (formData.image) {
				const pathImg = formData.image.path;
				deleteImageFirestore(pathImg)
					.then(() => {
						console.log("Imagen subida a Firebase ELIMIADA");
					})
					.catch((error) => {
						console.error("Imagen subiuda a Firebase NO SE PUDO ELIMINAR");
					});
			}
		}
	};

	const handleSave = async () => {
		setIsLoadingApp(true);
		console.log("formData", formData);
		if (!formData.info_customer.name) {
			toast.warning("Debes subir una imagen del Evento.");
			setIsLoadingApp(false);
			return;
		}
		if (formData.info_ticket.quantity == 0) {
			toast.warning("Debes ponerle un Título al Evento.");
			setIsLoadingApp(false);
			return;
		}

		// TODO
		try {
			// 	if (isUpdate) {
			// 		console.log(">ES UPDATE");
			// 		const formData2 = { ...formData };
			// 		await updateEvent(dataSelected._id, formData2);
			// 		toast.success("Evento actualizado correctamente");
			// 	} else {
			// 		console.log(">ES CREATE");
			// 		const formData2 = { ...formData };
			// 		await postEvent(formData2);
			// 		toast.success("Evento agregado correctamente");
			// 	}
			// 	handleCloseModal();
			// 	setReload(!reload);
			// 	setIsLoadingApp(false);
		} catch (error) {
			toast.error("Error al guardar el evento");
			setIsLoadingApp(false);
		}
	};

	const handleDelete = (row) => {
		Swal.fire({
			title: "¿Estás seguro?",
			text: `Se eliminará el Evento seleccionado, ¿Desea continuar?`,
			icon: "warning",
			showCancelButton: true,
			confirmButtonColor: "#3085d6",
			cancelButtonColor: "#d33",
			confirmButtonText: "Sí, eliminar",
		}).then(async (result) => {
			console.log("CLIC ELIMINAR SI 1");
			if (result.isConfirmed) {
				try {
					console.log("CLIC ELIMINAR SI 2");
					await deleteEvent(row.original._id); // Assume you have this API function
					toast.success("Evento eliminado correctamente");
					handleReloadData();
				} catch (e) {
					console.log("Error en handleDelete", e);
					toast.error("Error al eliminar el evento");
				}
			}
		});
	};

	const handleClickRow = (dataSelected) => {
		setDataSelected(dataSelected);
		setProductSelected(dataSelected);
	};

	const handleReloadData = async () => {
		setIsLoadingUsers(true);
		setReload(!reload);
	};

	const table = useMaterialReactTable({
		columns,
		data: compras,
		createDisplayMode: "modal",
		editDisplayMode: "modal",
		enableEditing: true,
		muiTableBodyRowProps: ({ row }) => ({
			onClick: () => {
				handleClickRow(row.original);
			},
			sx: {
				backgroundColor: row.original === dataSelected ? "#E2b753 " : "inherit",
				cursor: "pointer",
			},
		}),
		getRowId: (row) => row.id,
		muiTableContainerProps: {
			sx: {
				minHeight: "300px",
			},
		},
		onCreatingRowCancel: () => setValidationErrors({}),
		onEditingRowCancel: () => setValidationErrors({}),
		onEditingRowSave: handleSave,
		renderRowActions: ({ row, table }) => (
			<Box sx={{ display: "flex", gap: "1rem" }}>
				<Tooltip title='Edit'>
					<IconButton
						disabled
						onClick={() => {
							setModalOpen(true);
							setDataSelected(row.original);
							setFormData(row.original);
							setIsUpdate(true);
						}}
					>
						<EditIcon />
					</IconButton>
				</Tooltip>
				<Tooltip title='Eliminar'>
					<IconButton disabled sx={{ ml: -3 }} color='error' onClick={() => handleDelete(row)}>
						<DeleteIcon x={{ ml: -3 }} />
					</IconButton>
				</Tooltip>
			</Box>
		),
		renderTopToolbarCustomActions: ({ table }) => (
			<Box>
				<Tooltip title='Actualizar'>
					<IconButton onClick={handleReloadData}>
						<RefreshIcon color='inherit' sx={{ display: "block" }} />
					</IconButton>
				</Tooltip>
				{/* <Button
					sx={{ backgroundColor: "#E2b753" }}
					variant='contained'
					onClick={() => {
						setModalOpen(true);
						setIsUpdate(false);
					}}
				>
					+ Nueva Compra
				</Button> */}
			</Box>
		),
		state: {
			isLoading: isLoadingUsers,
			isSaving: isUpdateData,
			showProgressBars: isLoadingUsers,
		},
	});

	return (
		<>
			<MaterialReactTable table={table} setProductSelected={setProductSelected} />

			{/* NUEVO */}
			<Dialog
				open={modalOpen}
				onClose={handleCloseModal}
				PaperProps={{
					sx: {
						width: "50vw", // Ancho relativo al viewport

						position: "relative", // Para posicionar el botón de cierre
					},
				}}
			>
				<DialogTitle sx={{ background: "#002e82", color: "white", mb: 3 }}>{formData._id ? "Editar Compra" : "Nueva Compra"}</DialogTitle>
				{/* <DialogContent>
					<Stack spacing={1}>
						<Select value={formData.event || eventos[0]} onChange={handleSelectChange} label='Eventos'>
				
							{eventos.map((event) => (
								<MenuItem key={event._id} value={event}>
									{event.title}
								</MenuItem>
							))}
						</Select>
						<TextField label='Nombre' value={formData.info_customer.name} onChange={(e) => setFormData({ ...formData, info_customer: { ...formData.info_customer, name: e.target.value } })} />

						<Stack direction={"row"}>
							<TextField
								label='Teléfono'
								value={formData.info_customer.telephone}
								onChange={(e) => setFormData({ ...formData, info_customer: { ...formData.info_customer, telephoneame: e.target.value } })}
								sx={{ mr: 0.5 }}
							/>
							<TextField
								label='Correo Electrónico'
								value={formData.info_customer.email}
								onChange={(e) => setFormData({ ...formData, info_customer: { ...formData.info_customer, email: e.target.value } })}
								sx={{ ml: 0.5 }}
							/>
						</Stack>

						<Stack direction={"row"}>
							<TextField
								label='Boletos'
								type='number'
								value={formData.info_ticket.quantity}
								onChange={(e) => setFormData({ ...formData, info_ticket: { ...formData.info_ticket, quantity: e.target.value } })}
								fullWidth
								sx={{ mr: 1 }}
							/>
							<TextField label='Precio Unitario' value={formData.event?.info_event?.price} fullWidth InputLabelProps={{ shrink: true }} sx={{ mr: 1 }} />

							<TextField label='Total' value={formData.event?.info_event?.price * formData?.info_ticket?.quantity} fullWidth />
						</Stack>

			
					</Stack>
				</DialogContent> */}
				<DialogActions>
					<Button onClick={handleCloseModal}>Cancelar</Button>
					<Button onClick={handleSave} variant='contained' sx={{ bgcolor: "#E2b753", color: "white" }}>
						{formData._id ? "Actualizar" : "Crear"}
					</Button>
				</DialogActions>
			</Dialog>
			<Dialog
				PaperProps={{
					sx: {
						width: "800px", // Cambia este valor al ancho que desees
						maxWidth: "none", // Opcional, para asegurarte de que el ancho no esté limitado
					},
				}}
				open={imageModalOpen}
				onClose={() => setImageModalOpen(false)}
			>
				<DialogContent>
					<img src={selectedImage} alt='Selected' style={{ width: "100%", height: "auto" }} />
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setImageModalOpen(false)}>Cerrar</Button>
				</DialogActions>
			</Dialog>
		</>
	);
};

const queryClient = new QueryClient();

const TabCompras = ({ setProductSelected }) => (
	<QueryClientProvider client={queryClient}>
		<Example setProductSelected={setProductSelected} />
	</QueryClientProvider>
);

export default TabCompras;
