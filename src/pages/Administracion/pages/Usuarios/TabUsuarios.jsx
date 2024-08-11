import { useEffect, useMemo, useState } from "react";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, MenuItem, Select, Stack, TextField, Tooltip, InputAdornment, Checkbox, FormControlLabel } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import { MaterialReactTable, useMaterialReactTable } from "material-react-table";
import { ToastContainer, toast } from "react-toastify";
import Swal from "sweetalert2";
import { getUsers } from "../../../../api/gets";
import { postUser } from "../../../../api/posts";
import { deleteUser } from "../../../../api/deletes";
import { updateUser } from "../../../../api/updates";

const Example = () => {
	const [isLoadingUsers, setIsLoadingUsers] = useState(true);
	const [users, setUsers] = useState([]);
	const [modalOpen, setModalOpen] = useState(false);
	const [dataSelected, setDataSelected] = useState(null);
	const [isUpdate, setIsUpdate] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [changePassword, setChangePassword] = useState(false);

	const [formData, setFormData] = useState({
		_id: null,
		username: "",
		email: "",
		password: "",
		confirmPassword: "",
		rol: "ADMIN",
	});

	useEffect(() => {
		const fetchData = async () => {
			try {
				const usuarios = await getUsers();
				setUsers(usuarios);
			} catch (error) {
				console.error("Error fetching users", error);
			} finally {
				setIsLoadingUsers(false);
			}
		};

		fetchData();
	}, []);

	const columns = useMemo(
		() => [
			{ accessorKey: "username", header: "Nombre de Usuario", size: 150 },
			{ accessorKey: "email", header: "Correo Electrónico", size: 200 },
			{ accessorKey: "rol", header: "Rol", size: 100 },
		],
		[]
	);

	const handleCloseModal = () => {
		setModalOpen(false);
		setDataSelected(null);
		setFormData({
			_id: null,
			username: "",
			email: "",
			password: "",
			confirmPassword: "",
			rol: "ADMIN",
		});
		setChangePassword(false);
	};

	const handleSave = async () => {
		if (!formData.username || !formData.email || !formData.rol) {
			toast.warning("Todos los campos son obligatorios.");
			return;
		}

		if (!isUpdate) {
			if (!formData.password || !formData.confirmPassword) {
				toast.warning("Las contraseñas  no pueden estar vacías 1.");
				return;
			}
			if (formData.password !== formData.confirmPassword) {
				toast.warning("Las contraseñas deben coincidir.");
				return;
			}
		}
		if (isUpdate && changePassword) {
			if (!formData.password || !formData.confirmPassword) {
				toast.warning("Las contraseñas  no pueden estar vacías.");
				return;
			}
			if (formData.password !== formData.confirmPassword) {
				toast.warning("Las contraseñas deben coincidir.");
				return;
			}
		}

		try {
			if (isUpdate) {
				let values;
				if (changePassword) {
					values = { username: formData.username, email: formData.email, password: formData.password, rol: formData.rol };
				} else {
					values = { username: formData.username, email: formData.email, rol: formData.rol };
				}
				console.log("update values", values);
				await updateUser(formData._id, values);
				toast.success("Usuario actualizado correctamente");
			} else {
				await postUser(formData);
				toast.success("Usuario agregado correctamente");
			}
			handleCloseModal();
			const updatedUsers = await getUsers();
			setUsers(updatedUsers);
		} catch (error) {
			toast.error("Error al guardar el usuario");
		}
	};

	const handleDelete = async (row) => {
		const result = await Swal.fire({
			title: "¿Estás seguro?",
			text: "Se eliminará el usuario seleccionado. ¿Desea continuar?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonColor: "#3085d6",
			cancelButtonColor: "#d33",
			confirmButtonText: "Sí, eliminar",
		});

		if (result.isConfirmed) {
			try {
				await deleteUser(row.original._id);
				toast.success("Usuario eliminado correctamente");
				const updatedUsers = await getUsers();
				setUsers(updatedUsers);
			} catch (error) {
				toast.error("Error al eliminar el usuario");
			}
		}
	};

	const handleEditClick = (dataSelected) => {
		setDataSelected(dataSelected);
		setFormData({
			_id: dataSelected._id,
			username: dataSelected.username,
			email: dataSelected.email,
			password: "",
			confirmPassword: "",
			rol: dataSelected.rol,
		});
		setIsUpdate(true);
		setChangePassword(false);
		setModalOpen(true);
	};

	const handleReloadData = async () => {
		setIsLoadingUsers(true);
		const updatedUsers = await getUsers();
		setUsers(updatedUsers);
		setIsLoadingUsers(false);
	};

	const table = useMaterialReactTable({
		columns,
		data: users,
		enableEditing: true,
		getRowId: (row) => row._id,
		muiTableContainerProps: { sx: { minHeight: "300px" } },
		onEditingRowSave: handleSave,
		renderRowActions: ({ row }) => (
			<Box sx={{ display: "flex", gap: "1rem" }}>
				<Tooltip title='Edit'>
					<IconButton onClick={() => handleEditClick(row.original)}>
						<EditIcon />
					</IconButton>
				</Tooltip>
				<Tooltip title='Eliminar'>
					<IconButton color='error' onClick={() => handleDelete(row)}>
						<DeleteIcon />
					</IconButton>
				</Tooltip>
			</Box>
		),
		renderTopToolbarCustomActions: () => (
			<Box>
				<Tooltip title='Actualizar'>
					<IconButton onClick={handleReloadData}>
						<RefreshIcon />
					</IconButton>
				</Tooltip>
				<Button
					variant='contained'
					onClick={() => {
						setIsUpdate(false);
						setModalOpen(true);
					}}
				>
					+ Nuevo Usuario
				</Button>
			</Box>
		),
		state: { isLoading: isLoadingUsers },
	});

	return (
		<>
			<MaterialReactTable table={table} />
			<ToastContainer />
			<Dialog open={modalOpen} onClose={handleCloseModal} PaperProps={{ sx: { width: "50vw" } }}>
				<DialogTitle sx={{ background: "#002e82", color: "white" }}>{isUpdate ? "Editar Usuario" : "Nuevo Usuario"}</DialogTitle>
				<DialogContent>
					<Stack spacing={1} sx={{ pt: 2 }}>
						<TextField label='Nombre de Usuario' value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} fullWidth />
						<TextField label='Correo Electrónico' value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} fullWidth />
						<Select label='Rol' value={formData.rol} onChange={(e) => setFormData({ ...formData, rol: e.target.value })} fullWidth>
							<MenuItem value='ADMIN'>Admin</MenuItem>
							{/* <MenuItem value='USER'>User</MenuItem> */}
						</Select>

						{/* Mostrar los campos de contraseña al crear un nuevo usuario o cuando se marca el checkbox en edición */}
						{!isUpdate || (isUpdate && changePassword) ? (
							<>
								<TextField
									label='Contraseña'
									type={showPassword ? "text" : "password"}
									value={formData.password}
									onChange={(e) => setFormData({ ...formData, password: e.target.value })}
									fullWidth
									InputProps={{
										endAdornment: (
											<InputAdornment position='end'>
												<IconButton onClick={() => setShowPassword(!showPassword)}>{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton>
											</InputAdornment>
										),
									}}
								/>
								<TextField
									label='Confirmar Contraseña'
									type={showConfirmPassword ? "text" : "password"}
									value={formData.confirmPassword}
									onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
									fullWidth
									InputProps={{
										endAdornment: (
											<InputAdornment position='end'>
												<IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>{showConfirmPassword ? <VisibilityOff /> : <Visibility />}</IconButton>
											</InputAdornment>
										),
									}}
								/>
							</>
						) : null}

						{/* Checkbox para cambiar la contraseña (solo en edición) */}
						{isUpdate && <FormControlLabel control={<Checkbox checked={changePassword} onChange={() => setChangePassword(!changePassword)} />} label='Cambiar Contraseña' />}
					</Stack>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleCloseModal}>Cancelar</Button>
					<Button onClick={handleSave} variant='contained' sx={{ bgcolor: "#E2b753", color: "white" }}>
						{isUpdate ? "Actualizar" : "Crear"}
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
};

const queryClient = new QueryClient();

const TabUsuarios = () => (
	<QueryClientProvider client={queryClient}>
		<Example />
	</QueryClientProvider>
);

export default TabUsuarios;
