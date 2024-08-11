import React, { useEffect, useState } from "react";
import usePersonalization from "../../../../../hooks/usePersonalization";
import { useAppContext } from "../../../../../context/AppProvider";
import { Avatar, Box, Button, Chip, Divider, Grid, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import { updatePersonalization } from "../../../../../api/updates";
import { handleImageUpload } from "../../../../../utils/firebase";
import { toast } from "react-toastify";
import DeleteIcon from "@mui/icons-material/Delete";

const Mujeres = () => {
	const { personalizacion, setReload } = usePersonalization("MUJERES");
	const { setIsLoadingApp, isLoadingApp } = useAppContext();
	const [sedes, setSedes] = useState([]);
	const [textos, setTextos] = useState({
		texto1: "",
		texto2: "",
		texto3: "",
	});

	useEffect(() => {
		if (personalizacion) {
			setTextos({
				texto1: personalizacion.texto1,
				texto2: personalizacion.texto2,
				texto3: personalizacion.texto3,
			});
			setSedes(personalizacion.sedes);
		}
	}, [personalizacion]);

	const handleTextChange = (event, field) => {
		setTextos({ ...textos, [field]: event.target.value });
	};

	const handleTextSedesChange = (event, index, field) => {
		const newCedes = [...sedes];
		newCedes[index][field] = event.target.value;
		setSedes(newCedes);
	};

	const handleAddSede = () => {
		setSedes([...sedes, { nombre: "", direccion: "", horario: "", celular: "" }]);
	};

	const handleDeleteDay = (index) => {
		setSedes((prev) => prev.filter((_, i) => i !== index));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setIsLoadingApp(true);
		let data = { ...textos };
		data.sedes = sedes;
		console.log("data", data);
		try {
			await updatePersonalization("MUJERES", data);
			setReload((prev) => !prev);

			toast.success("Cambios Guardados");
		} catch (error) {
			toast.error("No se pudo actualizar los datos, intente de nuevo");
			console.error("Error al actualizar la personalización:", error);
		} finally {
			setIsLoadingApp(false);
		}
	};
	return (
		<Box sx={{ padding: 2, border: "1px solid #ddd", background: "#FFF", borderRadius: 2 }}>
			<Typography variant='h5' gutterBottom sx={{ textAlign: "center", mb: 2 }}>
				Personalización de la Página MUJERES
				<IconButton
					onClick={() => {
						window.open("/#/se-parte/mujeres", "_blank");
					}}
				>
					<Tooltip title='Ir a MUJERES'>
						<PreviewIcon sx={{ width: 35, height: 35, mt: -0.5 }} />
					</Tooltip>
				</IconButton>
			</Typography>
			<form onSubmit={handleSubmit}>
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='1er Sección' />
				</Divider>

				<Box sx={{ marginBottom: 2 }}>
					<Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 2 }}>
						{personalizacion?.imagen1 ? (
							<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
								<Avatar src={personalizacion?.imagen1} alt='Imagen seleccionada' sx={{ width: 400, height: 150, borderRadius: 1 }} />
							</Box>
						) : (
							<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
								<Avatar src='' alt='Imagen seleccionada' sx={{ width: 400, height: 150, borderRadius: 1 }} />
							</Box>
						)}
						<Button variant='contained' component='label' sx={{ marginTop: 2 }}>
							Subir Imagen Principal
							<input
								type='file'
								accept='image/*'
								hidden
								onChange={(e) => {
									handleImageUpload(e, personalizacion?.imagen1, "MUJERES", "imagen1", setIsLoadingApp, setReload);
								}}
							/>
						</Button>
					</Box>

					<TextField margin='dense' size='small' label='Titulo Encabezado' variant='outlined' fullWidth value={textos.texto1} onChange={(e) => handleTextChange(e, "texto1")} required />
					<TextField
						multiline
						rows={3}
						margin='dense'
						size='small'
						label='Descripción Encabezado'
						variant='outlined'
						fullWidth
						value={textos.texto2}
						onChange={(e) => handleTextChange(e, "texto2")}
						required
					/>
				</Box>
				{/* ===== SECCION SEDES ===== */}
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='seccion SEDES ' />
				</Divider>

				<Box sx={{ marginBottom: 2, ml: 4, mt: 2 }}>
					{sedes?.map((e, index) => (
						<Grid container spacing={1} key={index} sx={{ mb: 3 }}>
							<Grid item xs={3}>
								<TextField margin='dense' size='small' label='Nombre' variant='outlined' fullWidth value={e.nombre} onChange={(event) => handleTextSedesChange(event, index, "nombre")} required />
							</Grid>
							<Grid item xs={5.2}>
								<TextField
									multiline
									rows={3}
									margin='dense'
									size='small'
									label='Dirección'
									variant='outlined'
									fullWidth
									value={e.direccion}
									onChange={(event) => handleTextSedesChange(event, index, "direccion")}
									required
								/>
							</Grid>
							<Grid item xs={3}>
								<TextField
									multiline
									rows={3}
									margin='dense'
									size='small'
									label='Horario'
									variant='outlined'
									fullWidth
									value={e.horario}
									onChange={(event) => handleTextSedesChange(event, index, "horario")}
									required
								/>
							</Grid>
							<Grid item xs={0.5}>
								<IconButton color='error' sx={{ mt: 4 }} onClick={() => handleDeleteDay(index)}>
									<DeleteIcon />
								</IconButton>
							</Grid>
							<Grid item xs={3} sx={{ mt: -7.45 }}>
								<TextField margin='dense' size='small' label='Teléfono' variant='outlined' fullWidth value={e.celular} onChange={(event) => handleTextSedesChange(event, index, "celular")} required />
							</Grid>
						</Grid>
					))}
				</Box>
				<Button variant='outlined' onClick={handleAddSede} sx={{ py: 2, px: 4, ml: 4, mt: 1 }}>
					+ Agregar nueva Sede
				</Button>
				<Divider sx={{ mb: 2, mt: 5 }}>
					<Chip label='Guardar' />
				</Divider>
				<Button sx={{ py: 2 }} variant='contained' color='primary' type='submit' fullWidth disabled={isLoadingApp}>
					{isLoadingApp ? "Guardando..." : "Guardar Cambios"}
				</Button>
			</form>
		</Box>
	);
};

export default Mujeres;
