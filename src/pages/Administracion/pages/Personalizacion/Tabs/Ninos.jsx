import React, { useState, useEffect } from "react";
import { Avatar, Box, Button, Chip, Divider, Grid, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import { handleImageUpload, handleVideoUpload } from "../../../../../utils/firebase";
import { useAppContext } from "../../../../../context/AppProvider";
import { updatePersonalization } from "../../../../../api/updates";
import usePersonalization from "../../../../../hooks/usePersonalization";
import { toast } from "react-toastify";

const Ninos = () => {
	const { personalizacion, setReload } = usePersonalization("NINOS");
	const { setIsLoadingApp, isLoadingApp } = useAppContext();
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
	const [videoURL, setVideoURL] = useState(null);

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
			setVideoURL(personalizacion.video1);
		}
	}, [personalizacion]);

	const handleTextChange = (event, field) => {
		setTextos({ ...textos, [field]: event.target.value });
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setIsLoadingApp(true);
		let data = { ...textos, videoURL };

		try {
			await updatePersonalization("NINOS", data);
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
								handleImageUpload(e, personalizacion?.imagen1, "NINOS", "imagen1", setIsLoadingApp, setReload);
							}}
						/>
					</Button>
				</Box>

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
							size='small'
							multiline
							rows={3}
							label='Descripción 4'
							variant='outlined'
							fullWidth
							value={textos.texto14}
							onChange={(e) => handleTextChange(e, "texto14")}
							required
						/>
					</Grid>
				</Grid>

				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Video' />
				</Divider>
				<Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 2 }}>
					{videoURL && (
						<video controls width='400'>
							<source src={videoURL} type='video/mp4' />
							Your browser does not support the video tag.
						</video>
					)}
					<Button variant='contained' component='label' sx={{ marginTop: 2 }}>
						Subir Video
						<input type='file' accept='video/*' hidden onChange={(e) => handleVideoUpload(e, personalizacion?.video1, "NINOS", "video1", setIsLoadingApp, setReload)} />
					</Button>
				</Box>

				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Texto Video' />
				</Divider>
				<Grid container spacing={4} sx={{ marginBottom: 4, px: 2 }}>
					<Grid item xs={6}>
						<TextField margin='dense' size='small' label='Texto Video 1' variant='outlined' fullWidth value={textos.texto15} onChange={(e) => handleTextChange(e, "texto15")} required />
					</Grid>
					<Grid item xs={6}>
						<TextField
							multiline
							rows={3}
							margin='dense'
							size='small'
							label='Texto Video 2'
							variant='outlined'
							fullWidth
							value={textos.texto16}
							onChange={(e) => handleTextChange(e, "texto16")}
							required
						/>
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

export default Ninos;
