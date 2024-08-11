import React from "react";
import usePersonalization from "../../../../../hooks/usePersonalization";
import { useEffect } from "react";
import { Avatar, Box, Button, Chip, Divider, Grid, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import { handleImageUpload } from "../../../../../utils/firebase";
import { useAppContext } from "../../../../../context/AppProvider";
import { useState } from "react";
import { updatePersonalization } from "../../../../../api/updates";
import { toast } from "react-toastify";

const Ninos = () => {
	const { personalizacion, setReload } = usePersonalization("NINOS");
	const { setIsLoadingApp } = useAppContext();
	const [videoURL, setVideoURL] = useState(null);
	const [isLoading, setIsLoading] = useState(false);

	const [textos, setTextos] = useState({
		texto1: "",
		texto2: "",
		texto3: "",
		texto4: "",
		texto5: "",
		texto6: "",
		texto7: "",
		texto8: "",
		texto9: "",
		texto10: "",
		texto11: "",
		texto12: "",
		texto13: "",
		texto14: "",
		texto15: "",
		texto16: "",
	});

	useEffect(() => {
		if (personalizacion) {
			setTextos({
				texto1: personalizacion.texto1,
				texto2: personalizacion.texto2,
				texto3: personalizacion.texto3,
				texto4: personalizacion.texto4,
				texto5: personalizacion.texto5,
				texto6: personalizacion.texto6,
				texto7: personalizacion.texto7,
				texto8: personalizacion.texto8,
				texto9: personalizacion.texto9,
				texto10: personalizacion.texto10,
				texto11: personalizacion.texto11,
				texto12: personalizacion.texto12,
				texto13: personalizacion.texto13,
				texto14: personalizacion.texto14,
				texto15: personalizacion.texto15,
				texto16: personalizacion.texto16,
			});
		}
	}, [personalizacion]);

	const handleTextChange = (event, field) => {
		setTextos({ ...textos, [field]: event.target.value });
	};

	const handleSubmit = async (event) => {
		event.preventDefault(); // Prevent default form submission behavior
		setIsLoadingApp(true); // Set loading state to true

		// Data to be sent
		let data = { ...textos };

		try {
			await updatePersonalization("NINOS", data); // Wait for the updatePersonalization function to complete
		} catch (error) {
			toast.error("No se pudo actualizar los datos, intente de nuevo");
			console.error("Error al actualizar la personalización:", error);
		} finally {
			setIsLoadingApp(false); // Set loading state to false
		}
	};

	return (
		<Box sx={{ padding: 2, border: "1px solid #ddd", background: "#FFF", borderRadius: 2 }}>
			<Typography variant='h5' gutterBottom sx={{ textAlign: "center", mb: 2 }}>
				Personalización de la Página NIÑOS{" "}
				<IconButton
					onClick={() => {
						window.open("/#/se-parte/ninos", "_blank");
					}}
				>
					<Tooltip title='Ir a Niños'>
						<PreviewIcon sx={{ width: 35, height: 35, mt: -0.5 }} />
					</Tooltip>
				</IconButton>
			</Typography>
			<form onSubmit={handleSubmit}>
				{/* ===== SECCION ENCABEZADO ===== */}
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Encabezado' />
				</Divider>
				<Box sx={{ marginBottom: 2 }}>
					<TextField margin='dense' size='small' label='Texto Encabezado 1' variant='outlined' fullWidth value={textos.texto1} onChange={(e) => handleTextChange(e, "texto1")} required />
					<TextField margin='dense' size='small' label='Texto Encabezado 2' variant='outlined' fullWidth value={textos.texto2} onChange={(e) => handleTextChange(e, "texto2")} required />
				</Box>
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
								setIsLoadingApp(true);
								handleImageUpload(e, personalizacion?.imagen1, "NINOS", setIsLoadingApp, setReload);
							}}
						/>
					</Button>
				</Box>

				{/* ===== SECCION EDADES ===== */}
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Sección Edades' />
				</Divider>
				<Grid container spacing={4} sx={{ marginBottom: 4, px: 2 }}>
					<Grid item xs={6}>
						<TextField margin='dense' size='small' label='Título 1' variant='outlined' fullWidth value={textos.texto3} onChange={(e) => handleTextChange(e, "texto3")} required />
						<TextField margin='dense' size='small' label='Subtítulo 1' variant='outlined' fullWidth value={textos.texto4} onChange={(e) => handleTextChange(e, "texto4")} required />
						<TextField
							multiline
							rows={3}
							margin='dense'
							size='small'
							label='Descripción 1'
							variant='outlined'
							fullWidth
							value={textos.texto5}
							onChange={(e) => handleTextChange(e, "texto5")}
							required
						/>
					</Grid>
					<Grid item xs={6}>
						<TextField margin='dense' size='small' label='Título 2' variant='outlined' fullWidth value={textos.texto6} onChange={(e) => handleTextChange(e, "texto6")} required />
						<TextField margin='dense' size='small' label='Subtítulo 2' variant='outlined' fullWidth value={textos.texto7} onChange={(e) => handleTextChange(e, "texto7")} required />
						<TextField
							multiline
							rows={3}
							margin='dense'
							size='small'
							label='Descripción 2'
							variant='outlined'
							fullWidth
							value={textos.texto8}
							onChange={(e) => handleTextChange(e, "texto8")}
							required
						/>
					</Grid>
				</Grid>
				<Grid container spacing={4} sx={{ marginBottom: 4, px: 2 }}>
					<Grid item xs={6}>
						<TextField margin='dense' size='small' label='Título 3' variant='outlined' fullWidth value={textos.texto9} onChange={(e) => handleTextChange(e, "texto9")} required />
						<TextField margin='dense' size='small' label='Subtítulo 3' variant='outlined' fullWidth value={textos.texto10} onChange={(e) => handleTextChange(e, "texto10")} required />
						<TextField
							multiline
							rows={3}
							margin='dense'
							size='small'
							label='Descripción 3'
							variant='outlined'
							fullWidth
							value={textos.texto11}
							onChange={(e) => handleTextChange(e, "texto11")}
							required
						/>
					</Grid>
					<Grid item xs={6}>
						<TextField margin='dense' size='small' label='Título 4' variant='outlined' fullWidth value={textos.texto12} onChange={(e) => handleTextChange(e, "texto12")} required />
						<TextField margin='dense' size='small' label='Subtítulo 4' variant='outlined' fullWidth value={textos.texto13} onChange={(e) => handleTextChange(e, "texto13")} required />
						<TextField
							margin='dense'
							multiline
							rows={3}
							size='small'
							label='Descripción 4'
							variant='outlined'
							fullWidth
							value={textos.texto14}
							onChange={(e) => handleTextChange(e, "texto14")}
							required
						/>
					</Grid>
				</Grid>
				<Grid container spacing={4} sx={{ marginBottom: 4, px: 2 }}>
					<Grid item xs={6}>
						<TextField margin='dense' size='small' label='Título Video' variant='outlined' fullWidth value={textos.texto15} onChange={(e) => handleTextChange(e, "texto15")} required />
						<TextField
							multiline
							rows={3}
							margin='dense'
							size='small'
							label='Descripción Video'
							variant='outlined'
							fullWidth
							value={textos.texto16}
							onChange={(e) => handleTextChange(e, "texto16")}
							required
						/>
					</Grid>
					<Grid item xs={6}>
						<input accept='video/*' type='file' onChange={handleVideoUpload} disabled={isLoading} />
						{isLoading ? <p>Cargando...</p> : videoURL && <video src={videoURL} controls />}
					</Grid>
				</Grid>
				{/* ===== GUARDAR ===== */}
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Guardar  ' />
				</Divider>
				<Button fullWidth type='submit' variant='contained' color='primary' sx={{ py: 2, mt: 1 }}>
					Guardar Cambios
				</Button>
			</form>
		</Box>
	);
};

export default Ninos;
