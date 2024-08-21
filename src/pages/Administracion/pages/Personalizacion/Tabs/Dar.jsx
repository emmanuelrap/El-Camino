import React, { useEffect, useState } from "react";
import usePersonalization from "../../../../../hooks/usePersonalization";
import { useAppContext } from "../../../../../context/AppProvider";
import { Avatar, Box, Button, Chip, Divider, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import { updatePersonalization } from "../../../../../api/updates";
import { handleImageUpload } from "../../../../../utils/firebase";
import { toast } from "react-toastify";
import ImagesUploader from "../../../../../components/atoms/ImagesUploader";
import { scrollToTop } from "../../../../../utils/screen";

const Dar = () => {
	const { personalizacion, setReload } = usePersonalization("DAR");
	const { setIsLoadingApp, isLoadingApp } = useAppContext();
	const [textos, setTextos] = useState({
		texto1: "",
		texto2: "",
		texto3: "",
		texto4: "",
		texto5: "",
		texto6: "",
	});

	useEffect(() => {
		scrollToTop();
	}, []);

	useEffect(() => {
		if (personalizacion) {
			setTextos({
				texto1: personalizacion.texto1,
				texto2: personalizacion.texto2,
				texto3: personalizacion.texto3,
				texto4: personalizacion.texto4,
				texto5: personalizacion.texto5,
				texto6: personalizacion.texto6,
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
			await updatePersonalization("DAR", data);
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
				Personalización de la Página DAR
				<IconButton
					onClick={() => {
						window.open("/#/dar", "_blank");
					}}
				>
					<Tooltip title='Ir a DAR'>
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
							Subir Imagen
							<input
								type='file'
								accept='image/*'
								hidden
								onChange={(e) => {
									handleImageUpload(e, personalizacion?.imagen1, "DAR", "imagen1", setIsLoadingApp, setReload);
								}}
							/>
						</Button>
					</Box>

					<TextField margin='dense' size='small' label='Título dinámico' variant='outlined' fullWidth value={textos.texto1} onChange={(e) => handleTextChange(e, "texto1")} required />
					<TextField margin='dense' size='small' label='subtitulo' variant='outlined' fullWidth value={textos.texto2} onChange={(e) => handleTextChange(e, "texto2")} required />
				</Box>
				{/* ==== SECCION FORMULARIO ==== */}
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label=' Formulario ' />
				</Divider>
				<Box sx={{ marginBottom: 2 }}>
					<TextField margin='dense' size='small' label='Texto Imagen 2' variant='outlined' fullWidth value={textos.texto3} onChange={(e) => handleTextChange(e, "texto3")} required />
					<TextField margin='dense' size='small' label='Texto negritas' variant='outlined' fullWidth value={textos.texto4} onChange={(e) => handleTextChange(e, "texto4")} required />
					<ImagesUploader idDocumento={"DAR"} propertyToUpdate={"galeria"} arrayImages={personalizacion?.galeria} setReload={setReload} maxLength={3} />
				</Box>
				{/* ===== SECCION GRACIAS ===== */}
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label=' Sección Gracias ' />
				</Divider>
				<Box sx={{ marginBottom: 2 }}>
					<TextField margin='dense' size='small' label='texto' variant='outlined' fullWidth value={textos.texto5} onChange={(e) => handleTextChange(e, "texto5")} required />
					<TextField margin='dense' size='small' label='texto' variant='outlined' fullWidth value={textos.texto6} onChange={(e) => handleTextChange(e, "texto6")} required />
				</Box>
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

export default Dar;
