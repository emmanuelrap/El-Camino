import React, { useState } from "react";
import { Box, TextField, Button, Typography, Avatar, IconButton, Tooltip, Divider, Chip, Grid } from "@mui/material";
import PreviewIcon from "@mui/icons-material/Preview";
import appFirebase from "../../../../../../credencialesFireStore";
import { getStorage, ref, deleteObject, uploadBytes, getDownloadURL } from "firebase/storage";
import { v4 as genID } from "uuid";
import { useAppContext } from "../../../../../context/AppProvider";
import { toast } from "react-toastify";
import { getPersonalizationByID, updateEvent } from "../../../../../api/gets";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { updatePersonalization } from "../../../../../api/updates";
import { extractPathFromFirebaseUrl } from "../../../../../utils/firebase";
import axios from "axios";

const Inicio = () => {
	// DATA PEROSNALIZACION
	const [personalizacion, setPersonalizacion] = useState(null);
	const [horarios, setHorarios] = useState([]);
	const navigate = useNavigate();

	useEffect(() => {
		const fetchData = async () => {
			const personalizacion = await getPersonalizationByID("INICIO");
			setPersonalizacion(personalizacion);
			setHorarios(personalizacion.horarios);
		};
		fetchData();
	}, []);

	useEffect(() => {
		console.log("personalizacion", personalizacion);
		if (personalizacion) {
			setTexts({
				encabezado1: personalizacion.texto1,
				encabezado2: personalizacion.texto2,
				tituloFirma: personalizacion.texto3,
				descripcionFirma: personalizacion.texto4,
				textoFirma: personalizacion.texto5,
			});

			setImages({
				imgEncabezado: personalizacion.imagen1,
				img1: personalizacion.imagen2,
				img2: personalizacion.imagen3,
				img3: personalizacion.imagen4,
				img4: personalizacion.imagen5,
				imgHorario: personalizacion.imagen6,
				imgCede1: personalizacion.imagen7,
				imgCede2: personalizacion.imagen8,
			});
		}
	}, [personalizacion]);

	const { setIsLoadingApp } = useAppContext();
	const storage = getStorage(appFirebase);
	const [texts, setTexts] = useState({
		encabezado1: "",
		encabezado2: "",
		tituloFirma: "",
		descripcionFirma: "",
		textoFirma: "",
	});
	const [images, setImages] = useState({
		imgEncabezado: null,
		img1: null,
		img2: null,
		img3: null,
		img4: null,
		imgHorario: null,
		imgCede1: null,
		imgCede2: null,
	});

	// const initialHorarios = [
	// 	{ dia: "Domingo", descripcion: "Reunión general", hora: "11:00 a.m." },
	// 	{ dia: "Domingo", descripcion: "Teens", hora: "11:00 a.m." },
	// 	{ dia: "Domingo", descripcion: "Jóvenes", hora: "5:00 p.m." },
	// ];

	const handleTextChange = (event, field) => {
		setTexts({ ...texts, [field]: event.target.value });
	};

	const handleImageChange = (event, field) => {
		const file = event.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setImages({ ...images, [field]: reader.result });
			};
			reader.readAsDataURL(file);
		}
	};

	const handleTextHorarioChange = (event, index, field) => {
		const newHorarios = [...horarios];
		newHorarios[index][field] = event.target.value;
		setHorarios(newHorarios);
	};

	const handleAddDay = () => {
		setHorarios([...horarios, { dia: "", descripcion: "", hora: "" }]);
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		// Aquí puedes manejar el envío del formulario, integrando los datos
		const data = {
			texto1: texts.encabezado1,
			texto2: texts.encabezado2,
			texto3: texts.tituloFirma,
			texto4: texts.descripcionFirma,
			texto5: texts.textoFirma,
			horarios: horarios,
			imagen1: images.imgEncabezado,
			imagen2: images.img1,
			imagen3: images.img2,
			imagen4: images.img3,
			imagen5: images.img4,
			imagen6: images.imgHorario,
			imagen7: images.imgCede1,
			imagen8: images.imgCede2,
		};
		console.log("Datos a enviar:", data);
		updatePersonalization("INICIO", data);
	};

	// ---- FIREBASE ----- //

	const handleImageUpload = async (e, urlImage) => {
		console.log("urlImage", urlImage);
		try {
			// Eliminar imagen si se va a reemplazar...
			// if (formData.image) {
			const pathImg = extractPathFromFirebaseUrl(urlImage);
			if (pathImg) {
				// se pudo obtener el path

				await deleteImageFirestore(pathImg);
			}

			// Subir imagen...
			const archivo = e.target.files[0];

			await handleSubirImagen(archivo, urlImage);
		} catch (generalError) {
			toast.error("Ha ocurrido un error durante el proceso de carga de imagen.");
			console.error("Error general en handleImageUpload:", generalError);
		}
	};

	const handleSubirImagen = async (file, urlImage) => {
		try {
			const dataImgUp = await uploadImageFirestore(file);
			const newUrl = dataImgUp.url;
			// barberSelected.imagenes.push(dataImgUp);
			// const newValues = { imagenes: barberSelected.imagenes };
			// await updateBarber(newValues, barberSelected._id);
			//setFormData({ ...formData, image: dataImgUp });

			console.log("dataImgUp", dataImgUp);
			const response = await axios.patch(import.meta.env.VITE_PERSONALIZATIONS_URL + "-update-image", {
				url: urlImage, // URL a buscar en el documento
				newData: newUrl, // Nueva data para reemplazar
			});
			console.log("response frontend:", response);
			toast.success("Imagen Actualizada.");
		} catch (error) {
			toast.error("Error al subir imagen.");
			console.error(error);
		} finally {
			setIsLoadingApp(false); // Oculta el indicador de carga
		}
	};

	const uploadImageFirestore = async (file) => {
		try {
			const id = genID();
			const extension = file.name.split(".").pop();
			const pathImg = `Personalizacion/Inicio/${id}.${extension}`;
			const refArchivo = ref(storage, pathImg);

			// Subir imagen a Firestore
			await uploadBytes(refArchivo, file);
			const urlImg = await getDownloadURL(refArchivo);
			console.log("urlImg", urlImg);
			return {
				url: urlImg,
				id: id,
				path: pathImg,
			};
		} catch (error) {
			console.error("Error en: uploadImageFirestore()", error);
			throw new Error("Error al subir la imagen a Firebase Storage");
		}
	};

	// Función para eliminar una imagen de Firebase Storage
	const deleteImageFirestore = async (path) => {
		try {
			const storage = getStorage();
			const refArchivo = ref(storage, path);

			// Eliminar imagen de Firestore
			await deleteObject(refArchivo);
			toast.info("Imagen Anterior Eliminada.");
		} catch (error) {
			console.error("Error en: deleteImageFirestore()", error);
			toast.error("Imagen Anterior NO  Eliminada.");
			throw new Error("Error al eliminar la imagen de Firebase Storage");
		}
	};

	return (
		<Box sx={{ padding: 2, border: "1px solid #ddd", background: "#FFF", borderRadius: 2 }}>
			<Typography variant='h5' gutterBottom sx={{ textAlign: "center", mb: 2 }}>
				Personalización de la Página INICIO{" "}
				<IconButton
					onClick={() => {
						window.open("/", "_blank");
					}}
				>
					<Tooltip title='Ir a Inicio'>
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
					<TextField margin='dense' size='small' label='Texto Encabezado 1' variant='outlined' fullWidth value={texts.encabezado1} onChange={(e) => handleTextChange(e, "encabezado1")} required />
					<TextField margin='dense' size='small' label='Texto Encabezado 2' variant='outlined' fullWidth value={texts.encabezado2} onChange={(e) => handleTextChange(e, "encabezado2")} required />
				</Box>
				<Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 2 }}>
					{images.imgEncabezado ? (
						<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
							<Avatar src={images.imgEncabezado} alt='Imagen seleccionada' sx={{ width: 400, height: 150, borderRadius: 1 }} />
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
								handleImageChange(e, "imgEncabezado");
								setIsLoadingApp(true);
								handleImageUpload(e, images.imgEncabezado);
							}}
						/>
					</Button>
				</Box>

				{/* ===== SECCION FIRMA ===== */}
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Sección Firma' />
				</Divider>
				<Box sx={{ marginBottom: 2 }}>
					<TextField margin='dense' size='small' label='Texto Título' variant='outlined' fullWidth value={texts.tituloFirma} onChange={(e) => handleTextChange(e, "tituloFirma")} required />
					<TextField
						margin='dense'
						size='small'
						label='Texto Descripción'
						variant='outlined'
						fullWidth
						value={texts.descripcionFirma}
						onChange={(e) => handleTextChange(e, "descripcionFirma")}
						required
					/>
					<TextField margin='dense' size='small' label='Texto Firma' variant='outlined' fullWidth value={texts.textoFirma} onChange={(e) => handleTextChange(e, "textoFirma")} required />
				</Box>

				{/* ===== SECCION 4 IMAGENES ===== */}
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Sección 4 imágenes' />
				</Divider>
				<Grid container spacing={2} sx={{ marginBottom: 2 }}>
					{[1, 2, 3, 4].map((col) => (
						<Grid item xs={3} key={col}>
							<Box
								sx={{
									display: "flex",
									flexDirection: "column",
									gap: 0,
									borderLeft: col !== 1 ? "1px solid rgba(0, 0, 0, 0.12)" : "none",
									paddingLeft: col !== 1 ? 2 : 0,
								}}
							>
								{images[`img${col}`] ? (
									<Box sx={{ display: "flex", justifyContent: "center", marginBottom: 2 }}>
										<Avatar src={images[`img${col}`]} alt='Imagen seleccionada' sx={{ width: 100, height: 100, borderRadius: 2 }} />
									</Box>
								) : (
									<Box sx={{ display: "flex", justifyContent: "center", marginBottom: 2 }}>
										<Avatar src='' alt='Imagen seleccionada' sx={{ width: 100, height: 100, borderRadius: 2 }} />
									</Box>
								)}
								<Button variant='contained' component='label'>
									Subir Imagen
									<input
										type='file'
										accept='image/*'
										hidden
										onChange={(e) => {
											handleImageChange(e, `img${col}`);
											setIsLoadingApp(true);
											handleImageUpload(e, images[`img${col}`]);
										}}
									/>
								</Button>
							</Box>
						</Grid>
					))}
				</Grid>

				{/* ===== SECCION HORARIOS ===== */}
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Sección Horarios' />
				</Divider>
				<Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 2 }}>
					{images.imgHorario ? (
						<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
							<Avatar src={images.imgHorario} alt='Imagen seleccionada' sx={{ width: 100, height: 100, borderRadius: 1 }} />
						</Box>
					) : (
						<Box sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
							<Avatar src='' alt='Imagen seleccionada' sx={{ width: 100, height: 100, borderRadius: 2 }} />
						</Box>
					)}
					<Button variant='contained' component='label' sx={{ marginTop: 2 }}>
						Subir Imagen
						<input
							type='file'
							accept='image/*'
							hidden
							onChange={(e) => {
								handleImageChange(e, "imgHorario");
								setIsLoadingApp(true);
								handleImageUpload(e);
							}}
						/>
					</Button>
				</Box>
				<Box sx={{ marginBottom: 2 }}>
					{horarios.map((e, index) => (
						<Grid container spacing={2} key={index}>
							<Grid item xs={4}>
								<TextField margin='dense' size='small' label='Día' variant='outlined' fullWidth value={e.dia} onChange={(event) => handleTextHorarioChange(event, index, "dia")} required />
							</Grid>
							<Grid item xs={4}>
								<TextField
									margin='dense'
									size='small'
									label='Descripción'
									variant='outlined'
									fullWidth
									value={e.descripcion}
									onChange={(event) => handleTextHorarioChange(event, index, "descripcion")}
									required
								/>
							</Grid>
							<Grid item xs={4}>
								<TextField margin='dense' size='small' label='Hora' variant='outlined' fullWidth value={e.hora} onChange={(event) => handleTextHorarioChange(event, index, "hora")} required />
							</Grid>
						</Grid>
					))}
				</Box>
				<Button variant='outlined' onClick={handleAddDay}>
					+ Agregar nuevo día
				</Button>

				{/* ===== SECCION CEDES ===== */}
				<Divider sx={{ mb: 1, mt: 5 }}>
					<Chip label='Sección Cedes' />
				</Divider>
				<Grid container spacing={2} sx={{ marginBottom: 2 }}>
					{[1, 2].map((col) => (
						<Grid item xs={6} key={col}>
							<Box
								sx={{
									display: "flex",
									flexDirection: "column",
									gap: 0,
									borderLeft: col !== 1 ? "1px solid rgba(0, 0, 0, 0.12)" : "none",
									paddingLeft: col !== 1 ? 2 : 0,
								}}
							>
								{images[`imgCede${col}`] ? (
									<Box sx={{ display: "flex", justifyContent: "center", marginBottom: 2 }}>
										<Avatar src={images[`imgCede${col}`]} alt='Imagen seleccionada' sx={{ width: 100, height: 100, borderRadius: 2 }} />
									</Box>
								) : (
									<Box sx={{ display: "flex", justifyContent: "center", marginBottom: 2 }}>
										<Avatar src='' alt='Imagen seleccionada' sx={{ width: 100, height: 100, borderRadius: 2 }} />
									</Box>
								)}
								<Button variant='contained' component='label' sx={{ width: 200, mx: "auto" }}>
									Subir Imagen
									<input
										type='file'
										accept='image/*'
										hidden
										onChange={(e) => {
											handleImageChange(e, `imgCede${col}`);
											setIsLoadingApp(true);
											handleImageUpload(e, images[`imgCede${col}`]);
										}}
									/>
								</Button>
							</Box>
						</Grid>
					))}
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

export default Inicio;
