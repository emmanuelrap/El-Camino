import React, { useEffect, useState } from "react";
import usePersonalization from "../../../../../hooks/usePersonalization";
import { handleImageUpload, uploadImageFirestore, deleteImageFirestore, extractPathFromFirebaseUrl } from "../../../../../utils/firebase";
import { Avatar, Box, Button, Chip, Divider, IconButton, Tooltip, Typography } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import { useAppContext } from "../../../../../context/AppProvider";

const Eventos = () => {
	const { setIsLoadingApp } = useAppContext();
	const { personalizacion, setReload } = usePersonalization("EVENTOS");

	return (
		<Box sx={{ padding: 2, border: "1px solid #ddd", background: "#FFF", borderRadius: 2 }}>
			<Typography variant='h5' gutterBottom sx={{ textAlign: "center", mb: 2 }}>
				Personalización de la Página EVENTOS{" "}
				<IconButton
					onClick={() => {
						window.open("#/eventos", "_blank");
					}}
				>
					<Tooltip title='Ir a Eventos'>
						<PreviewIcon sx={{ width: 35, height: 35, mt: -0.5 }} />
					</Tooltip>
				</IconButton>
			</Typography>
			{/* ===== SECCION ENCABEZADO ===== */}
			<Divider sx={{ mb: 1, mt: 5 }}>
				<Chip label='Encabezado' />
			</Divider>
			<Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 2 }}>
				{personalizacion?.imagen1 ? (
					<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
						<Avatar src={personalizacion?.imagen1} alt='Imagen seleccionada' sx={{ width: 400, height: 200, borderRadius: 1 }} />
					</Box>
				) : (
					<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
						<Avatar src='' alt='Imagen seleccionada' sx={{ width: 400, height: 200, borderRadius: 2 }} />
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
							handleImageUpload(e, personalizacion?.imagen1, "EVENTOS", "imagen1", setIsLoadingApp, setReload);
						}}
					/>
				</Button>
			</Box>
		</Box>
	);
};

export default Eventos;
