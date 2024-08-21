import React, { useEffect, useState } from "react";
import { Box, Grid, Modal, Pagination, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import usePersonalization from "../../hooks/usePersonalization";
import { scrollToTop } from "../../utils/screen";
import { useAppContext } from "../../context/AppProvider";
import ImageAnt from "../../components/ant/ImageAnt";

const Hombres = () => {
	const { personalizacion, setReload } = usePersonalization("HOMBRES");
	const { handleLoadPage } = useAppContext();
	const [ref1, inView1] = useInView({ threshold: 0.05 });
	const [ref2, inView2] = useInView({ threshold: 0.05 });
	const [selectedImage, setSelectedImage] = useState(null);
	const [modalOpen, setModalOpen] = useState(false);
	const [page, setPage] = useState(1);
	const itemsPerPage = 6;

	const handleChange = (event, value) => {
		setPage(value);
	};

	// Calcula el índice inicial y final de los elementos para la página actual
	const startIndex = (page - 1) * itemsPerPage;
	const endIndex = startIndex + itemsPerPage;

	const imageVariantsEntradaIzquierda = {
		hidden: { opacity: 0, x: -50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	useEffect(() => {
		handleLoadPage();
		scrollToTop();
	}, []);

	const handleOpenModal = (image) => {
		setSelectedImage(image);
		setModalOpen(true);
	};

	const handleCloseModal = () => {
		setModalOpen(false);
		setSelectedImage(null);
	};

	// Procesa el texto para separar las partes en negritas
	const texto2 = personalizacion?.texto2 || "";
	const partes = texto2.split(/(<b>.*?<\/b>)/g).map((parte, index) => {
		if (parte.startsWith("<b>") && parte.endsWith("</b>")) {
			return <strong key={index}>{parte.replace(/<\/?b>/g, "")}</strong>;
		}
		return parte;
	});

	return (
		<Box sx={{ overflow: "hidden", position: "relative", background: "white", zIndex: 1 }}>
			<img src={personalizacion?.imagen1} style={{ width: "100%", height: "125vh" }} />
			<Stack
				sx={{
					width: "100%",
					height: "450px",
					backgroundColor: "#fff",
					justifyContent: "center",
					alignItems: "center",
					textAlign: "center",
					zIndex: 1,
				}}
			>
				<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
					<Typography variant='h4' sx={{ color: "#333", fontWeight: "bold", mb: 8, width: 700 }}>
						{personalizacion?.texto1}
					</Typography>
				</motion.div>

				<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
					<Typography variant='h6' sx={{ color: "#555", width: 800 }}>
						{partes}
					</Typography>
				</motion.div>
			</Stack>

			<Box
				sx={{
					width: "100%",
					backgroundColor: "#fafaf6",
					backgroundSize: "cover",
					backgroundPosition: "left",
					pb: 10,
					mt: -2,
					zIndex: 1,
				}}
			>
				<Typography variant='h4' sx={{ mx: "auto", textAlign: "center", fontWeight: "bold", py: 5 }}>
					GALERÍA
				</Typography>
				<Box>
					<Grid container spacing={3} sx={{ maxWidth: 1000, mx: "auto" }}>
						{personalizacion?.galeria?.slice(startIndex, endIndex).map((src, index) => (
							<Grid item xs={12} sm={6} md={4} key={index}>
								<motion.div initial={{ opacity: 1, scale: 1 }} whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }} onClick={() => handleOpenModal(src)} style={{ cursor: "pointer" }}>
									<ImageAnt image={src} height={250} width={"100%"} />
								</motion.div>
							</Grid>
						))}
					</Grid>

					<Pagination count={Math.ceil(personalizacion?.galeria?.length / itemsPerPage)} page={page} onChange={handleChange} sx={{ mt: 4, display: "flex", justifyContent: "center" }} />
				</Box>
			</Box>

			<Modal open={modalOpen} onClose={handleCloseModal}>
				<Box
					sx={{
						position: "absolute",
						top: "50%",
						left: "50%",
						transform: "translate(-50%, -50%)",
						width: 400,
						bgcolor: "background.paper",
						border: "2px solid #000",
						boxShadow: 24,
						p: 4,
					}}
				>
					<img src={selectedImage} alt='Selected' style={{ width: "100%" }} />
				</Box>
			</Modal>
		</Box>
	);
};

export default Hombres;
