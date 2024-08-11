import React, { useEffect, useState } from "react";
import usePersonalization from "../../../../../hooks/usePersonalization";
import { useAppContext } from "../../../../../context/AppProvider";
import { Avatar, Box, Button, Chip, Divider, Grid, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import { updatePersonalization } from "../../../../../api/updates";
import { handleImageUpload } from "../../../../../utils/firebase";
import { toast } from "react-toastify";

const Matrimonios = () => {
	const { personalizacion, setReload } = usePersonalization("MATRIMONIOS");
	const { setIsLoadingApp, isLoadingApp } = useAppContext();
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
		}
	}, [personalizacion]);

	const handleTextChange = (event, field) => {
		setTextos({ ...textos, [field]: event.target.value });
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setIsLoadingApp(true);
		let data = { ...textos };

		try {
			await updatePersonalization("MATRIMONIOS", data);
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
									handleImageUpload(e, personalizacion?.imagen1, "MATRIMONIOS", "imagen1", setIsLoadingApp, setReload);
								}}
							/>
						</Button>
					</Box>
				</Box>
				<Divider sx={{ mb: 2, mt: 5 }}>
					<Chip label='1er Seccion' />
				</Divider>
				<Grid container>
					<Grid item xs={4}>
						<Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 2, mt: 1 }}>
							{personalizacion?.imagen2 ? (
								<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
									<Avatar src={personalizacion?.imagen2} alt='Imagen seleccionada' sx={{ width: 200, height: 150, borderRadius: 1 }} />
								</Box>
							) : (
								<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
									<Avatar src='' alt='Imagen seleccionada' sx={{ width: 200, height: 150, borderRadius: 1 }} />
								</Box>
							)}
							<Button variant='contained' component='label' sx={{ marginTop: 2 }}>
								Subir Imagen
								<input
									type='file'
									accept='image/*'
									hidden
									onChange={(e) => {
										handleImageUpload(e, personalizacion?.imagen2, "MATRIMONIOS", "imagen2", setIsLoadingApp, setReload);
									}}
								/>
							</Button>
						</Box>
					</Grid>
					<Grid item xs={8}>
						<TextField margin='dense' size='small' label='Titulo' variant='outlined' fullWidth value={textos.texto1} onChange={(e) => handleTextChange(e, "texto1")} required />
						<TextField multiline rows={3} margin='dense' size='small' label='Párrafo 1' variant='outlined' fullWidth value={textos.texto2} onChange={(e) => handleTextChange(e, "texto2")} required />
						<TextField multiline rows={3} margin='dense' size='small' label='Párrafo 2' variant='outlined' fullWidth value={textos.texto3} onChange={(e) => handleTextChange(e, "texto3")} required />
					</Grid>
				</Grid>
				<Divider sx={{ mb: 2, mt: 5 }}>
					<Chip label='2da Sección' />
				</Divider>
				<Grid container>
					<Grid item xs={4}>
						<Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 2, mt: 1 }}>
							{personalizacion?.imagen3 ? (
								<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
									<Avatar src={personalizacion?.imagen3} alt='Imagen seleccionada' sx={{ width: 200, height: 150, borderRadius: 1 }} />
								</Box>
							) : (
								<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
									<Avatar src='' alt='Imagen seleccionada' sx={{ width: 200, height: 150, borderRadius: 1 }} />
								</Box>
							)}
							<Button variant='contained' component='label' sx={{ marginTop: 2 }}>
								Subir Imagen
								<input
									type='file'
									accept='image/*'
									hidden
									onChange={(e) => {
										handleImageUpload(e, personalizacion?.imagen3, "MATRIMONIOS", "imagen3", setIsLoadingApp, setReload);
									}}
								/>
							</Button>
						</Box>
					</Grid>
					<Grid item xs={8}>
						<TextField disabled margin='dense' size='small' label='Titulo' variant='outlined' fullWidth value={""} onChange={(e) => handleTextChange(e, "texto1")} required />
						<TextField disabled multiline rows={3} margin='dense' size='small' label='Párrafo 1' variant='outlined' fullWidth value={""} onChange={(e) => handleTextChange(e, "texto2")} required />
						<TextField disabled multiline rows={3} margin='dense' size='small' label='Párrafo 2' variant='outlined' fullWidth value={""} onChange={(e) => handleTextChange(e, "texto3")} required />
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
