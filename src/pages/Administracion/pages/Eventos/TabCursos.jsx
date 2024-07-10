import { useEffect, useMemo, useState } from "react";
import { Avatar, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Stack, TextField, Tooltip, Typography } from "@mui/material";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import { getEvents, addEvent, updateEvent } from "../../../../api/gets";
import { MRT_EditActionButtons, MaterialReactTable, useMaterialReactTable } from "material-react-table";
import { ToastContainer, toast } from "react-toastify";

const Example = ({ setProductSelected }) => {
	const [validationErrors, setValidationErrors] = useState({});
	const [isLoadingUsers, setIsLoadingUsers] = useState(true);
	const [isUpdateData, setIsUpdateData] = useState(false);
	const [eventos, setEventos] = useState([]);
	const [reload, setReload] = useState(false);
	const [isAdmin, setIsAdmin] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [dataSelected, setDataSelected] = useState(null);
	const [isUpdate, setIsUpdate] = useState(false);
	const [imageModalOpen, setImageModalOpen] = useState(false);
	const [selectedImage, setSelectedImage] = useState(null);
	const [formData, setFormData] = useState({
		title: "",

		description: "",
		startDate: "",
		location: {
			venue: "",
			address: "",
		},
		image: "",
		ticketInfo: {
			price: "",
			availableTickets: "",
			soldTickets: 0,
		},
		additionalInfo: {
			rows: "",
			columns: "",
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

	const columns = useMemo(
		() => [
			{
				accessorKey: "image",
				header: "Imagen",
				Cell: ({ cell }) => {
					const imageUrl = cell.getValue();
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
							src={imageUrl}
							onClick={() => {
								setSelectedImage(imageUrl);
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
				accessorKey: "startDate",
				header: "Fecha",
				muiEditTextFieldProps: {
					required: true,
				},
				size: 50,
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
				accessorKey: "ticketInfo.price",
				header: "Precio",
				size: 50,
				Cell: ({ cell }) => {
					const price = cell.getValue();
					return <Typography>${price} </Typography>;
				},
			},
			{
				accessorKey: "ticketInfo.availableTickets",
				header: "Boletos",
				size: 50,
			},
			{
				accessorKey: "ticketInfo.soldTickets",
				header: "Vendidos",
				size: 50,
			},
		],
		[validationErrors]
	);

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
			image: "",
			ticketInfo: {
				price: "",
				availableTickets: "",
				soldTickets: "",
			},
			additionalInfo: {
				rows: "",
				columns: "",
				order: "",
			},
		});
	};

	const handleSave = async () => {
		try {
			if (isUpdate) {
				await updateEvent(dataSelected._id, formData);
				toast.success("Evento actualizado correctamente");
			} else {
				await addEvent(formData);
				toast.success("Evento agregado correctamente");
			}
			handleCloseModal();
			setReload(!reload);
		} catch (error) {
			toast.error("Error al guardar el evento");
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
			if (result.isConfirmed) {
				try {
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
					<IconButton sx={{ ml: -3 }} color='error' onClick={() => handleDelete(row)}>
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
				<Button
					sx={{ backgroundColor: "#E2b753" }}
					variant='contained'
					onClick={() => {
						setModalOpen(true);
						setIsUpdate(false);
					}}
				>
					+ Agregar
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
			<Dialog open={modalOpen} onClose={handleCloseModal}>
				<DialogTitle>{isUpdate ? "Actualizar Evento" : "Agregar Evento"}</DialogTitle>
				<DialogContent>
					<Stack spacing={2}>
						<TextField label='Título' value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />

						<TextField label='Descripción' value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} multiline rows={4} />
						<TextField
							label='Fecha de Inicio'
							type='datetime-local'
							value={formData.startDate}
							onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
							InputLabelProps={{
								shrink: true,
							}}
							required
						/>
						<TextField label='Lugar' value={formData.location.venue} onChange={(e) => setFormData({ ...formData, location: { ...formData.location, venue: e.target.value } })} />
						<TextField label='Dirección' value={formData.location.address} onChange={(e) => setFormData({ ...formData, location: { ...formData.location, address: e.target.value } })} />
						<TextField
							label='Precio'
							type='number'
							value={formData.ticketInfo.price}
							onChange={(e) => setFormData({ ...formData, ticketInfo: { ...formData.ticketInfo, price: e.target.value } })}
							required
						/>
						<TextField
							label='Boletos Disponibles'
							type='number'
							value={formData.ticketInfo.availableTickets}
							onChange={(e) => setFormData({ ...formData, ticketInfo: { ...formData.ticketInfo, availableTickets: e.target.value } })}
						/>

						<TextField
							label='Altura Banner'
							type='number'
							value={formData.additionalInfo.rows}
							onChange={(e) => setFormData({ ...formData, additionalInfo: { ...formData.additionalInfo, rows: e.target.value } })}
						/>
						<TextField
							label='Anchura Banner'
							type='number'
							value={formData.additionalInfo.columns}
							onChange={(e) => setFormData({ ...formData, additionalInfo: { ...formData.additionalInfo, columns: e.target.value } })}
						/>

						{/* Componente para subir imagen */}
						<input
							type='file'
							onChange={(e) => {
								const file = e.target.files[0];
								const reader = new FileReader();
								reader.onloadend = () => {
									setFormData({ ...formData, image: reader.result });
								};
								if (file) {
									reader.readAsDataURL(file);
								}
							}}
						/>
						{formData.image && <img src={formData.image} alt='Selected' style={{ width: "100%", height: "auto" }} />}
					</Stack>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleCloseModal}>Cancelar</Button>
					<Button onClick={handleSave} variant='contained' sx={{ backgroundColor: "#E2b753" }}>
						{isUpdate ? "Actualizar" : "Agregar"}
					</Button>
				</DialogActions>
			</Dialog>
			<Dialog open={imageModalOpen} onClose={() => setImageModalOpen(false)}>
				<DialogTitle>Imagen</DialogTitle>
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

const TabCursos = ({ setProductSelected }) => (
	<QueryClientProvider client={queryClient}>
		<Example setProductSelected={setProductSelected} />
	</QueryClientProvider>
);

export default TabCursos;
