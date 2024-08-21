import React, { useEffect, useState } from "react";
import usePersonalization from "../../../../../hooks/usePersonalization";
import { useAppContext } from "../../../../../context/AppProvider";
import { Avatar, Box, Button, Chip, Divider, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import { updatePersonalization } from "../../../../../api/updates";
import { handleImageUpload } from "../../../../../utils/firebase";
import { toast } from "react-toastify";
import ImagesUploader from "../../../../../components/atoms/ImagesUploader";

const Nosotros = () => {
	const { personalizacion, setReload } = usePersonalization("FORMACION");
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
		texto17: "",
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
				texto17: personalizacion.texto17,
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
			await updatePersonalization("FORMACION", data);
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
				Personalización de la Página FORMACION
				<IconButton
					onClick={() => {
						window.open("/#/nosotros", "_blank");
					}}
				>
					<Tooltip title='Ir a FORMACION'>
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
									handleImageUpload(e, personalizacion?.imagen1, "FORMACION", "imagen1", setIsLoadingApp, setReload);
								}}
							/>
						</Button>
					</Box>

					<TextField margin='dense' size='small' label='Titulo ' variant='outlined' fullWidth value={textos.texto1} onChange={(e) => handleTextChange(e, "texto1")} />
					<TextField margin='dense' size='small' label='Subtitulo' variant='outlined' fullWidth value={textos.texto2} onChange={(e) => handleTextChange(e, "texto2")} />
				</Box>
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='1er Sección  ' />
				</Divider>
				<Box sx={{ marginBottom: 2 }}>
					<TextField margin='dense' size='small' label='Titulo' variant='outlined' fullWidth value={textos.texto3} onChange={(e) => handleTextChange(e, "texto3")} />
					<TextField multiline rows={3} margin='dense' size='small' label='Descripción' variant='outlined' fullWidth value={textos.texto4} onChange={(e) => handleTextChange(e, "texto4")} />
					<TextField multiline rows={3} margin='dense' size='small' label='Descripción' variant='outlined' fullWidth value={textos.texto5} onChange={(e) => handleTextChange(e, "texto5")} />

					<ImagesUploader idDocumento={"FORMACION"} propertyToUpdate={"imagen2"} arrayImages={personalizacion?.imagen2} setReload={setReload} />
				</Box>
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='2da Sección  ' />
				</Divider>
				<Box sx={{ marginBottom: 2 }}>
					<TextField margin='dense' size='small' label='Titulo' variant='outlined' fullWidth value={textos.texto6} onChange={(e) => handleTextChange(e, "texto6")} />
					<TextField multiline rows={3} margin='dense' size='small' label='Descripción' variant='outlined' fullWidth value={textos.texto7} onChange={(e) => handleTextChange(e, "texto7")} />
					<TextField multiline rows={3} margin='dense' size='small' label='Descripción' variant='outlined' fullWidth value={textos.texto8} onChange={(e) => handleTextChange(e, "texto8")} />
					<ImagesUploader idDocumento={"FORMACION"} propertyToUpdate={"imagen3"} arrayImages={personalizacion?.imagen3} setReload={setReload} />
				</Box>
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='3er Sección  ' />
				</Divider>
				<TextField margin='dense' size='small' label='Titulo' variant='outlined' fullWidth value={textos.texto9} onChange={(e) => handleTextChange(e, "texto9")} />
				<TextField multiline rows={3} margin='dense' size='small' label='Descripción' variant='outlined' fullWidth value={textos.texto10} onChange={(e) => handleTextChange(e, "texto10")} />
				<TextField multiline rows={3} margin='dense' size='small' label='Descripción' variant='outlined' fullWidth value={textos.texto11} onChange={(e) => handleTextChange(e, "texto11")} />
				<ImagesUploader idDocumento={"FORMACION"} propertyToUpdate={"imagen4"} arrayImages={personalizacion?.imagen4} setReload={setReload} />
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='4ta Sección  ' />
				</Divider>
				<TextField margin='dense' size='small' label='Titulo' variant='outlined' fullWidth value={textos.texto12} onChange={(e) => handleTextChange(e, "texto12")} />
				<TextField multiline rows={3} margin='dense' size='small' label='Descripción' variant='outlined' fullWidth value={textos.texto13} onChange={(e) => handleTextChange(e, "texto13")} />
				<TextField multiline rows={3} margin='dense' size='small' label='Descripción' variant='outlined' fullWidth value={textos.texto14} onChange={(e) => handleTextChange(e, "texto14")} />
				<ImagesUploader idDocumento={"FORMACION"} propertyToUpdate={"imagen5"} arrayImages={personalizacion?.imagen5} setReload={setReload} />
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='5ta Sección  ' />
				</Divider>
				<TextField margin='dense' size='small' label='Titulo' variant='outlined' fullWidth value={textos.texto15} onChange={(e) => handleTextChange(e, "texto15")} />
				<TextField multiline rows={3} margin='dense' size='small' label='Descripción' variant='outlined' fullWidth value={textos.texto16} onChange={(e) => handleTextChange(e, "texto16")} />
				<TextField multiline rows={3} margin='dense' size='small' label='Descripción' variant='outlined' fullWidth value={textos.texto17} onChange={(e) => handleTextChange(e, "texto17")} />
				<ImagesUploader idDocumento={"FORMACION"} propertyToUpdate={"imagen6"} arrayImages={personalizacion?.imagen6} setReload={setReload} />
				{/* G U A R D A R */}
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
export default Nosotros;
