import React from "react";
import usePersonalization from "../../../../../hooks/usePersonalization";
import { useEffect } from "react";
import { Avatar, Box, Button, Chip, Divider, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import { handleImageUpload } from "../../../../../utils/firebase";
import { useAppContext } from "../../../../../context/AppProvider";
import { useState } from "react";

const Ninos = () => {
	const { personalizacion, setReload } = usePersonalization("NINOS");
	const { setIsLoadingApp } = useAppContext();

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

		// try {
		// 	await updatePersonalization("INICIO", data); // Wait for the updatePersonalization function to complete
		// 	Swal.fire({
		// 		icon: "success",
		// 		title: "¡Éxito!",
		// 		text: "Se guardaron sus cambios Correctamente",
		// 		confirmButtonText: "Aceptar",
		// 	});
		// } catch (error) {
		// 	toast.error("No se pudo actualizar los datos, intente de nuevo");
		// 	console.error("Error al actualizar la personalización:", error);
		// } finally {
		// 	setIsLoadingApp(false); // Set loading state to false
		// }
	};

	return (
		<Box sx={{ padding: 2, border: "1px solid #ddd", background: "#FFF", borderRadius: 2 }}>
			<Typography variant='h5' gutterBottom sx={{ textAlign: "center", mb: 2 }}>
				Personalización de la Página NIÑOS{" "}
				<IconButton
					onClick={() => {
						window.open("/#/involucrate/ninos", "_blank");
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
			</form>
			;
		</Box>
	);
};

export default Ninos;
