import React, { useEffect, useState } from "react";
import usePersonalization from "../../../../../hooks/usePersonalization";
import { useAppContext } from "../../../../../context/AppProvider";
import { Avatar, Box, Button, Chip, Divider, Grid, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import DeleteIcon from "@mui/icons-material/Delete";
import { updatePersonalization } from "../../../../../api/updates";
import { handleImageUpload } from "../../../../../utils/firebase";
import { toast } from "react-toastify";
import ImagesUploader from "../../../../../components/atoms/ImagesUploader";

const Matrimonios = () => {
	const { personalizacion, setReload } = usePersonalization("MATRIMONIOS");
	const { setIsLoadingApp, isLoadingApp } = useAppContext();
	const [fechas, setFechas] = useState([]);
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
			setFechas(personalizacion.fechas || []);
		}
	}, [personalizacion]);

	const handleTextChange = (event, field) => {
		setTextos({ ...textos, [field]: event.target.value });
	};

	const handleFechaChange = (event, index) => {
		const newFechas = [...fechas];
		newFechas[index] = event.target.value;
		setFechas(newFechas);
	};

	const handleAddFecha = () => {
		setFechas([...fechas, ""]);
	};

	const handleRemoveFecha = (index) => {
		const newFechas = fechas.filter((_, i) => i !== index);
		setFechas(newFechas);
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setIsLoadingApp(true);
		let data = { ...textos, fechas };

		try {
			await updatePersonalization("MATRIMONIOS", data);
			//toast.success("Personalización actualizada con éxito");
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
				Personalización de la Página MATRIMONIOS{" "}
				<IconButton
					onClick={() => {
						window.open("/#/se-parte/matrimonios", "_blank");
					}}
				>
					<Tooltip title='Ir a Matrominios'>
						<PreviewIcon sx={{ width: 35, height: 35, mt: -0.5 }} />
					</Tooltip>
				</IconButton>
			</Typography>
			<form onSubmit={handleSubmit}>
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Encabezado' />
				</Divider>

				{/* Sección de Imagen */}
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
						<Button variant='outlined' component='label' sx={{ marginTop: 2 }}>
							Subir Imagen Principal
							<input
								type='file'
								accept='image/*'
								hidden
								onChange={(e) => {
									handleImageUpload(e, personalizacion?.imagen1, "MATRIMONIOS", "imagen1", setIsLoadingApp, setReload);
								}}
							/>
						</Button>
					</Box>
					{/* LOGO */}
					<Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 2 }}>
						{personalizacion?.imagen4 ? (
							<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
								<Avatar src={personalizacion?.imagen4} alt='Imagen seleccionada' sx={{ width: 100, height: 100, borderRadius: 1 }} />
							</Box>
						) : (
							<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
								<Avatar src='' alt='Imagen seleccionada' sx={{ width: 100, height: 100, borderRadius: 1 }} />
							</Box>
						)}
						<Button variant='outlined' component='label' sx={{ marginTop: 2 }}>
							Subir Logo
							<input
								type='file'
								accept='image/*'
								hidden
								onChange={(e) => {
									handleImageUpload(e, personalizacion?.imagen4, "MATRIMONIOS", "imagen4", setIsLoadingApp, setReload);
								}}
							/>
						</Button>
					</Box>
				</Box>

				{/* 1era Sección */}
				<Divider sx={{ mb: 2, mt: 5 }}>
					<Chip label='1er Seccion' />
				</Divider>
				<Grid container>
					<Grid item xs={4}>
						<ImagesUploader idDocumento={"MATRIMONIOS"} propertyToUpdate={"imagen2"} arrayImages={personalizacion?.imagen2} setReload={setReload} />
					</Grid>
					<Grid item xs={8}>
						<TextField margin='dense' size='small' label='Titulo' variant='outlined' fullWidth value={textos.texto1} onChange={(e) => handleTextChange(e, "texto1")} />
						<TextField multiline rows={3} margin='dense' size='small' label='Párrafo 1' variant='outlined' fullWidth value={textos.texto2} onChange={(e) => handleTextChange(e, "texto2")} />
						<TextField multiline rows={3} margin='dense' size='small' label='Párrafo 2' variant='outlined' fullWidth value={textos.texto3} onChange={(e) => handleTextChange(e, "texto3")} />
					</Grid>
				</Grid>

				{/* Seccion Fechas*/}
				<Divider sx={{ mb: 2, mt: 5 }}>
					<Chip label='Sección Fechas' />
				</Divider>
				<Grid container>
					<Grid item xs={4}>
						<ImagesUploader idDocumento={"MATRIMONIOS"} propertyToUpdate={"imagen3"} arrayImages={personalizacion?.imagen3} setReload={setReload} />
					</Grid>
					<Grid item xs={8}>
						<TextField margin='dense' size='small' label='Titulo' variant='outlined' fullWidth value={textos.texto4} onChange={(e) => handleTextChange(e, "texto4")} />

						{fechas.map((fecha, index) => (
							<Box key={index} sx={{ display: "flex", alignItems: "center", marginBottom: 1 }}>
								<TextField margin='dense' size='small' label={`Fecha ${index + 1}`} variant='outlined' fullWidth value={fecha} onChange={(e) => handleFechaChange(e, index)} />
								<IconButton onClick={() => handleRemoveFecha(index)}>
									<DeleteIcon />
								</IconButton>
							</Box>
						))}

						<Button variant='outlined' onClick={handleAddFecha} sx={{ marginTop: 2 }}>
							+ Agregar Fecha
						</Button>
					</Grid>
				</Grid>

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

export default Matrimonios;
