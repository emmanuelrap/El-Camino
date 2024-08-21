import { useEffect, useMemo, useState } from "react";
import { Avatar, Box, Button, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, IconButton, Stack, TextField, Tooltip, Typography } from "@mui/material";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import { getEventPurchases, getEvents } from "../../../../api/gets";
import { updateEvent } from "../../../../api/updates";
import { postEvent } from "../../../../api/posts";
import { MRT_EditActionButtons, MaterialReactTable, useMaterialReactTable } from "material-react-table";
import { ToastContainer, toast } from "react-toastify";
import { deleteEvent } from "../../../../api/deletes";
import Swal from "sweetalert2";
import { CloudUpload } from "@mui/icons-material";
import GroupsIcon from "@mui/icons-material/Groups";
import CancelIcon from "@mui/icons-material/Cancel";

import { v4 as genID } from "uuid";

import { useAppContext } from "../../../../context/AppProvider";
import appFirebase from "../../../../../credencialesFireStore";
import { getStorage, ref, deleteObject, uploadBytes, getDownloadURL } from "firebase/storage";
import TablaAsistentesEvento from "./TablaAsistentesEvento";

const Example = ({ setProductSelected }) => {
	const { setIsLoadingApp } = useAppContext();
	const storage = getStorage(appFirebase);
	const [validationErrors, setValidationErrors] = useState({});
	const [isLoadingUsers, setIsLoadingUsers] = useState(true);
	const [isUpdateData, setIsUpdateData] = useState(false);
	const [eventos, setEventos] = useState([]);
	const [eventoSel, setEventoSel] = useState(null);
	const [reload, setReload] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [dataSelected, setDataSelected] = useState(null);
	const [isUpdate, setIsUpdate] = useState(false);
	const [imageModalOpen, setImageModalOpen] = useState(false);
	const [asistentesModalOpen, setAsistentesModalOpen] = useState(false);
	const [selectedImage, setSelectedImage] = useState(null);
	const [comprasDelEvento, setComprasDelEvento] = useState([]);
	const [eventoGratis, setEventoGratis] = useState(false);

	const [formData, setFormData] = useState({
		title: "",
		description: "",
		startDate: "",
		location: {
			venue: "",
			address: "",
		},
		image: null,
		info_event: {
			price: 0,
			availableTickets: "",
			soldTickets: 0,
		},
		additionalInfo: {
			rows: 4,
			columns: 2,
		},
	});

	useEffect(() => {
		async function fetchData() {
			const eventos = await getEvents();
			setEventos(eventos);
			setIsLoadingUsers(false);
		}

		fetchData();
	}, [reload]);

	const getCurrentDateTime = () => {
		const now = new Date();
		const year = now.getFullYear();
		const month = String(now.getMonth() + 1).padStart(2, "0");
		const day = String(now.getDate()).padStart(2, "0");
		const hours = String(now.getHours()).padStart(2, "0");
		const minutes = String(now.getMinutes()).padStart(2, "0");
		return `${year}-${month}-${day}T${hours}:${minutes}`;
	};

	// ===== I M A G E N  ======
	const handleSubirImagen = async (file) => {
		try {
			const dataImgUp = await uploadImageFirestore(file);
			setFormData({ ...formData, image: dataImgUp });
			toast.success("Imagen actualizada en Firebase.");
			//Modificar el documento con el nuevo URL

			const values = {
				image: dataImgUp,
			};
			await updateEvent(dataSelected._id, values);
			toast.success("Imagen Actualizada en la Base de datos");
			setReload(!reload);
		} catch (error) {
			toast.error("Error al actualizar Imagen.");
			console.error(error);
		}
	};

	const uploadImageFirestore = async (file) => {
		try {
			const id = genID();
			const extension = file.name.split(".").pop();
			const pathImg = `Eventos/${id}.${extension}`;
			const refArchivo = ref(storage, pathImg);

			// Subir imagen a Firestore
			await uploadBytes(refArchivo, file);
			const urlImg = await getDownloadURL(refArchivo);
			console.log("urlImg", urlImg);
			return {
				url: urlImg,
				id: id,
				path: pathImg,
			};
		} catch (error) {
			console.error("Error en: uploadImageFirestore()", error);
			throw new Error("Error al subir la imagen a Firebase Storage");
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

	const columns = useMemo(
		() => [
			{
				accessorKey: "image",
				header: "Imagen",
				Cell: ({ cell }) => {
					const image = cell.getValue();
					return (
						<Avatar
							sx={{
								width: 70,
								height: 50,
								borderRadius: 1,
								border: 1,
								transition: "transform 0.25s",
								"&:hover": {
									transform: "scale(1.05)",
									cursor: "pointer",
								},
							}}
							src={image.url}
							onClick={() => {
								setSelectedImage(image.url);
								setImageModalOpen(true);
							}}
						/>
					);
				},
				muiEditTextFieldProps: {
					required: true,
				},
				size: 50,
			},
			{
				accessorKey: "title",
				header: "Nombre",
				muiEditTextFieldProps: {
					required: true,
				},
				size: 50,
			},
			{
				accessorKey: "additionalInfo.order",
				header: "Secuencia",
				muiEditTextFieldProps: {
					required: true,
				},
				size: 50,
			},

			{
				accessorKey: "startDate",
				header: "Fecha",
				size: 50,
				Cell: ({ cell }) => {
					const date = new Date(cell.getValue());
					return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
				},
				muiEditTextFieldProps: {
					required: true,
				},
			},
			{
				accessorKey: "description",
				header: "Descripción",
				size: 300,
				Cell: ({ cell }) => {
					const value = cell.getValue();
					return <Typography>{value.length > 50 ? `${value.substring(0, 65)}...` : value}</Typography>;
				},
			},
			{
				accessorKey: "info_event.price",
				header: "Precio",
				size: 50,
				Cell: ({ cell }) => {
					const price = cell.getValue();
					return <Typography>${price} </Typography>;
				},
			},
			{
				accessorKey: "info_event.availableTickets",
				header: "Boletos",
				size: 50,
			},
			{
				accessorKey: "info_event.soldTickets",
				header: "Vendidos",
				size: 50,
			},
			{
				accessorFn: (row) => row.info_event.price * row.info_event.soldTickets,
				id: "totalRecaudado",
				header: "Recaudación Total",
				size: 50,
				Cell: ({ cell }) => {
					const totalRecaudado = cell.getValue();
					return <Typography>${totalRecaudado.toFixed(2)}</Typography>;
				},
			},
		],
		[validationErrors]
	);

	const handleImageUpload = async (e) => {
		try {
			setIsLoadingApp(true); // Muestra un indicador de carga mientras se procesa

			// Eliminar imagen si se va a reemplazar...
			if (formData.image) {
				const pathImg = formData.image.path;
				try {
					await deleteImageFirestore(pathImg);
				} catch (error) {
					console.error("Error eliminando imagen anterior:", error);
				}
			}

			// Subir imagen...
			const archivo = e.target.files[0];
			if (archivo && archivo.type.startsWith("image/")) {
				try {
					await handleSubirImagen(archivo);
				} catch (error) {
					console.error("Error subiendo imagen:", error);
				}
			} else {
				toast.warning("Por favor sube una imagen.");
			}
		} catch (generalError) {
			toast.error("Ha ocurrido un error durante el proceso de carga de imagen.");
			console.error("Error general en handleImageUpload:", generalError);
		} finally {
			setIsLoadingApp(false); // Oculta el indicador de carga
		}
	};

	const handleCloseModal = () => {
		setModalOpen(false);
		setDataSelected(null);
		setFormData({
			title: "",
			description: "",
			startDate: "",
			location: {
				venue: "",
				address: "",
			},
			image: null,
			info_event: {
				price: "",
				availableTickets: "",
				soldTickets: 0,
			},
			additionalInfo: {
				rows: "",
				columns: "",
				order: "",
			},
		});
	};

	//Elimina la imagen si subió
	const handleCancelModal = () => {
		setModalOpen(false);
		setDataSelected(null);
		setFormData({
			title: "",
			description: "",
			startDate: "",
			location: {
				venue: "",
				address: "",
			},
			image: null,
			info_event: {
				price: "",
				availableTickets: "",
				soldTickets: 0,
			},
			additionalInfo: {
				rows: "",
				columns: "",
				order: "",
			},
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
		if (!formData.image) {
			toast.warning("Debes subir una imagen del Evento.");
			setIsLoadingApp(false);
			return;
		}
		if (formData.title === "") {
			toast.warning("Debes ponerle un Título al Evento.");
			setIsLoadingApp(false);
			return;
		}
		if (formData.startDate === "") {
			toast.warning("Debes poner una Fecha al evento.");
			setIsLoadingApp(false);
			return;
		}
		try {
			if (isUpdate) {
				console.log(">ES UPDATE");
				const formData2 = { ...formData };
				await updateEvent(dataSelected._id, formData2);
				toast.success("Evento actualizado correctamente");
			} else {
				console.log(">ES CREATE");
				const formData2 = { ...formData };
				await postEvent(formData2);
				toast.success("Evento agregado correctamente");
			}
			handleCloseModal();
			setReload(!reload);
			setIsLoadingApp(false);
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
					//Eliminar Documento
					await deleteEvent(row.original._id);
					//Eliminar imagen de firebase
					const pathImg = row.original.image.path;
					deleteImageFirestore(pathImg);
					toast.success("Evento eliminado correctamente");
					handleReloadData();
				} catch (e) {
					console.log("Error en handleDelete", e);
					toast.error("Error al eliminar el evento");
				}
			}
		});
	};

	const handleOpenEventAttendees = async (row) => {
		const eventSelected = row.original;
		const idEvent = eventSelected._id;
		const comprasDelEvento = await getEventPurchases(idEvent);
		setEventoSel(eventSelected);
		setComprasDelEvento(comprasDelEvento);
		setAsistentesModalOpen(true);

		//Abrir una modal con la tabla de los asistentes del evento
	};

	const handleClickRow = (dataSelected) => {
		setDataSelected(dataSelected);
		setProductSelected(dataSelected);
	};

	const handleReloadData = async () => {
		setIsLoadingUsers(true);
		setReload(!reload);
	};

	const handleCheckboxChange = (event) => {
		setFormData({ ...formData, info_event: { ...formData.info_event, availableTickets: "" } });
		setFormData({ ...formData, info_event: { ...formData.info_event, price: 0 } });
		setEventoGratis(event.target.checked);
	};

	const table = useMaterialReactTable({
		columns,
		data: eventos,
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
						sx={{ width: 38, height: 38 }}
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
					<IconButton sx={{ ml: -2.5, width: 38, height: 38 }} color='error' onClick={() => handleDelete(row)}>
						<DeleteIcon sx={{}} />
					</IconButton>
				</Tooltip>
				{/* VER ASISTENTES */}
				{row.original.info_event.price > 0 ? (
					<Tooltip title='Asistentes'>
						<IconButton sx={{ ml: -2.5, width: 38, height: 38 }} onClick={() => handleOpenEventAttendees(row)}>
							<GroupsIcon sx={{ width: 28, height: 28 }} />
						</IconButton>
					</Tooltip>
				) : (
					<IconButton disabled sx={{ ml: -2.5, width: 38, height: 38 }} onClick={() => handleOpenEventAttendees(row)}>
						<GroupsIcon sx={{ width: 28, height: 28 }} />
					</IconButton>
				)}
			</Box>
		),
		renderTopToolbarCustomActions: ({ table }) => (
			<Box>
				<Tooltip title='Actualizar'>
					<IconButton onClick={handleReloadData}>
						<RefreshIcon color='inherit' sx={{ display: "block" }} />
					</IconButton>
				</Tooltip>
				<Button
					sx={{ backgroundColor: "#E2b753" }}
					variant='contained'
					onClick={() => {
						setModalOpen(true);
						setIsUpdate(false);
					}}
				>
					+ Nuevo Evento
				</Button>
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
			<Dialog
				open={modalOpen}
				onClose={handleCloseModal}
				PaperProps={{
					sx: {
						width: "500px", // Cambia este valor al ancho que desees
						maxWidth: "none", // Opcional, para asegurarte de que el ancho no esté limitado
					},
				}}
			>
				<DialogTitle sx={{ background: "#002e82", mb: 3, color: "white" }}>
					{" "}
					<h3>{isUpdate ? "Actualizar Evento" : "Nuevo Evento"}</h3>
				</DialogTitle>
				<DialogContent>
					<Stack spacing={1.5} sx={{ pt: 1 }}>
						<TextField label='Título' value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />

						<TextField label='Descripción' value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} multiline rows={2} />
						<TextField
							label='Fecha de Inicio'
							type='datetime-local'
							value={formData.startDate}
							onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
							InputLabelProps={{
								shrink: true,
							}}
							inputProps={{
								min: getCurrentDateTime(),
							}}
							required
						/>
						<Stack direction={"row"}>
							<TextField sx={{ mr: 0.5 }} label='Lugar' value={formData.location.venue} onChange={(e) => setFormData({ ...formData, location: { ...formData.location, venue: e.target.value } })} />
							<TextField
								sx={{ ml: 0.5 }}
								label='Dirección'
								value={formData.location.address}
								onChange={(e) => setFormData({ ...formData, location: { ...formData.location, address: e.target.value } })}
							/>
						</Stack>

						<Stack direction={"row"}>
							<TextField
								label='Altura Banner'
								type='number'
								value={formData.additionalInfo.rows}
								onChange={(e) => setFormData({ ...formData, additionalInfo: { ...formData.additionalInfo, rows: e.target.value } })}
								sx={{ mr: 0.5 }}
							/>
							<TextField
								label='Anchura Banner'
								type='number'
								value={formData.additionalInfo.columns}
								onChange={(e) => setFormData({ ...formData, additionalInfo: { ...formData.additionalInfo, columns: e.target.value } })}
								sx={{ ml: 0.5 }}
							/>
							<TextField
								label='Secuencia'
								type='number'
								value={formData.additionalInfo.order}
								onChange={(e) => setFormData({ ...formData, additionalInfo: { ...formData.additionalInfo, order: e.target.value } })}
								sx={{ ml: 0.5 }}
							/>
						</Stack>

						<Stack direction={"column"}>
							<FormControlLabel control={<Checkbox checked={formData.isFree} onChange={handleCheckboxChange} />} label='Evento Gratuito' />
							{!eventoGratis && (
								<Stack direction={"row"}>
									<TextField
										label='Precio'
										type='number'
										value={formData.info_event.price}
										onChange={(e) => setFormData({ ...formData, info_event: { ...formData.info_event, price: e.target.value } })}
										required
										sx={{ mr: 0.5 }}
									/>
									<TextField
										label='Boletos Disponibles'
										type='number'
										value={formData.info_event.availableTickets}
										onChange={(e) => setFormData({ ...formData, info_event: { ...formData.info_event, availableTickets: e.target.value } })}
										sx={{ ml: 0.5 }}
									/>
								</Stack>
							)}
						</Stack>

						{/* Componente para subir imagen */}
						<Stack direction={"column"} justifyContent='center' alignItems='center'>
							<Avatar
								src={formData?.image?.url}
								alt='Selected'
								sx={{
									width: "70%",
									height: "auto",
									borderRadius: 1,
									border: 1,
									my: 2,
									boxShadow: 3,
								}}
							/>
							<Button variant='outlined' component='label' startIcon={<CloudUpload />} sx={{ width: "70%", py: 2, mt: 2 }}>
								{formData.image ? "Reemplazar Imagen" : "Subir Imagen"}
								<input
									type='file'
									accept='image/*'
									hidden
									onChange={(e) => {
										setIsLoadingApp(true);
										handleImageUpload(e);
									}}
								/>
							</Button>
						</Stack>
					</Stack>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleCancelModal}>Cancelar</Button>
					<Button onClick={handleSave} variant='contained' sx={{ backgroundColor: "#E2b753" }}>
						{isUpdate ? "Actualizar Evento" : "Crear Evento"}
					</Button>
				</DialogActions>
			</Dialog>
			{/*MODAL Imágenes del evento*/}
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

			{/*MODAL tabla asistentes por evento*/}
			<Dialog open={asistentesModalOpen} onClose={() => setAsistentesModalOpen(false)} maxWidth='lg' fullWidth>
				<IconButton
					aria-label='close'
					onClick={() => setAsistentesModalOpen(false)}
					sx={{
						position: "absolute",
						right: -5,
						top: -7,
						color: (theme) => theme.palette.grey[500],
					}}
				>
					<CancelIcon sx={{ width: 38, height: 38 }} />
				</IconButton>
				<DialogContent sx={{ backgroundColor: "#EEE", mt: 5 }}>
					<Avatar src={eventoSel?.image.url} />
					{/* ESTEE S EL PROBLEMA */}
					<TablaAsistentesEvento data={comprasDelEvento} />
				</DialogContent>
			</Dialog>
		</>
	);
};

const queryClient = new QueryClient();

const TabEventos = ({ setProductSelected }) => (
	<QueryClientProvider client={queryClient}>
		<Example setProductSelected={setProductSelected} />
	</QueryClientProvider>
);

export default TabEventos;
