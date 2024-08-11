import React, { useEffect, useState } from "react";
import usePersonalization from "../../../../../hooks/usePersonalization";
import { useAppContext } from "../../../../../context/AppProvider";
import { Avatar, Box, Button, Chip, Divider, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import { updatePersonalization } from "../../../../../api/updates";
import { handleImageUpload } from "../../../../../utils/firebase";
import { toast } from "react-toastify";

const Grupos = () => {
	const { personalizacion, setReload } = usePersonalization("GRUPOS");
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
			await updatePersonalization("GRUPOS", data);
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
				Personalización de la Página JOVENES{" "}
				<IconButton
					onClick={() => {
						window.open("/#/se-parte/grupos-casa", "_blank");
					}}
				>
					<Tooltip title='Ir a Grupos'>
						<PreviewIcon sx={{ width: 35, height: 35, mt: -0.5 }} />
					</Tooltip>
				</IconButton>
			</Typography>
			<form onSubmit={handleSubmit}>
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Encabezado' />
				</Divider>
				<Box sx={{ marginBottom: 2, textAlign: "center" }}>
					{personalizacion?.imagen1 ? (
						<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
							<Avatar src={personalizacion?.imagen1} alt='Imagen seleccionada' sx={{ width: 400, height: 150, borderRadius: 1 }} />
						</Box>
					) : (
						<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
							<Avatar src='' alt='Imagen seleccionada' sx={{ width: 400, height: 150, borderRadius: 1 }} />
						</Box>
					)}
					<Button variant='contained' component='label' sx={{ marginTop: 2, mx: "auto" }}>
						Subir Imagen Principal
						<input
							type='file'
							accept='image/*'
							hidden
							onChange={(e) => {
								handleImageUpload(e, personalizacion?.imagen1, "GRUPOS", "imagen1", setIsLoadingApp, setReload);
							}}
						/>
					</Button>
				</Box>
				<TextField margin='dense' size='small' label='Titulo 1 ' variant='outlined' fullWidth value={textos.texto1} onChange={(e) => handleTextChange(e, "texto1")} required />
				<TextField multiline rows={3} margin='dense' size='small' label='Descripción 1' variant='outlined' fullWidth value={textos.texto2} onChange={(e) => handleTextChange(e, "texto2")} required />
				<br /> <br />
				<TextField margin='dense' size='small' label='Titulo 2 ' variant='outlined' fullWidth value={textos.texto3} onChange={(e) => handleTextChange(e, "texto3")} required />
				<TextField multiline rows={3} margin='dense' size='small' label='Descripcion 2' variant='outlined' fullWidth value={textos.texto4} onChange={(e) => handleTextChange(e, "texto4")} required />
				<br /> <br />
				<TextField margin='dense' size='small' label='Titulo 3 ' variant='outlined' fullWidth value={textos.texto5} onChange={(e) => handleTextChange(e, "texto5")} required />
				<TextField multiline rows={3} margin='dense' size='small' label='Descripcion 3' variant='outlined' fullWidth value={textos.texto6} onChange={(e) => handleTextChange(e, "texto6")} required />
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

export default Grupos;
