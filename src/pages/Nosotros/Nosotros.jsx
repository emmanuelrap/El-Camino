import { Box, Stack, Typography, Paper } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Encabezado from "./components/Encabezado";
import { scrollToTop } from "../../utils/screen";

const Nosotros = () => {
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});
	const [ref3, inView3] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});
	const [ref4, inView4] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});

	const textVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0, transition: { duration: 1 } },
	};

	const imageVariantsEntradaIzquierda = {
		hidden: { opacity: 0, x: -50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	useEffect(() => {
		scrollToTop();
	}, []);

	return (
		<Box
			sx={{
				overflow: "hidden",
				position: "relative",
				background: "white",
				zIndex: 1,
			}}
		>
			<Encabezado />
			<Box sx={{ maxWidth: 1100, m: "auto", mt: 5 }}>
				<Stack spacing={10}>
					{/* Seccion 1 */}
					<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center" }}>
						<Box flex={7}>
							<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
									Ministerios - El Camino
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderLeft: 5, px: 3 }}>
									Los ministerios El Camino es una comunidad dedicada a ofrecer un espacio de fe, esperanza y amor. Nos esforzamos por guiar a nuestros miembros en su camino espiritual, proporcionando
									apoyo y enseñanza basada en los valores cristianos. Únete a nosotros para experimentar una relación más profunda con Dios y una comunidad acogedora que está aquí para caminar
									contigo.
								</Typography>
							</motion.div>
						</Box>
						<Box flex={5}>
							<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
								<Paper
									elevation={3}
									sx={{
										p: 2,
										textAlign: "center",
										pb: 5,
										overflow: "hidden",
										position: "relative",
										cursor: "pointer",
										transition: "transform 0.3s ease-in-out",
										"&:hover": { transform: "scale(1.05)" },
									}}
								>
									<motion.img
										src='/images/nosotros/nosotros1.png'
										alt='Retrato'
										style={{
											width: "100%",
											borderRadius: "6px",
											boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
										}}
									/>
								</Paper>
							</motion.div>
						</Box>
					</Stack>

					{/* Seccion 2 */}
					<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center" }}>
						<Box flex={5}>
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
								<Paper
									elevation={3}
									sx={{
										p: 2,
										textAlign: "center",
										pb: 5,
										overflow: "hidden",
										position: "relative",
										cursor: "pointer",
										transition: "transform 0.3s ease-in-out",
										"&:hover": { transform: "scale(1.05)" },
									}}
								>
									<motion.img
										src='/images/nosotros/nosotros2.png'
										alt='Retrato'
										style={{
											width: "100%",
											borderRadius: "8px",
											boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
										}}
									/>
								</Paper>
							</motion.div>
						</Box>
						<Box flex={7}>
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
									Valores de Nuestra Comunidad
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderRight: 5, px: 3 }}>
									En El Camino, valoramos la fe, la comunidad y el servicio. Creemos en vivir una vida de integridad y amor, reflejando los principios de Cristo en todas nuestras acciones. Nos
									comprometemos a servir a nuestra comunidad local y global, promoviendo la paz y la justicia.
								</Typography>
							</motion.div>
						</Box>
					</Stack>

					{/* Seccion 3 */}
					<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center" }}>
						<Box flex={7}>
							<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
									Ministerios - El Camino
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderLeft: 5, px: 3 }}>
									El Camino es una comunidad dedicada a ofrecer un espacio de fe, esperanza y amor. Nos esforzamos por guiar a nuestros miembros en su camino espiritual, proporcionando apoyo y
									enseñanza basada en los valores cristianos. Únete a nosotros para experimentar una relación más profunda con Dios y una comunidad acogedora que está aquí para caminar contigo.
								</Typography>
							</motion.div>
						</Box>
						<Box flex={5}>
							<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
								<Paper
									elevation={3}
									sx={{
										p: 2,
										textAlign: "center",
										pb: 5,
										overflow: "hidden",
										position: "relative",
										cursor: "pointer",
										transition: "transform 0.3s ease-in-out",
										"&:hover": { transform: "scale(1.05)" },
									}}
								>
									<motion.img
										src='/images/nosotros/nosotros1.png'
										alt='Retrato'
										style={{
											width: "100%",
											borderRadius: "6px",
											boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
										}}
									/>
								</Paper>
							</motion.div>
						</Box>
					</Stack>

					{/* Seccion 4 */}
					<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center" }}>
						<Box flex={5}>
							<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
								<Paper
									elevation={3}
									sx={{
										p: 2,
										textAlign: "center",
										pb: 5,
										overflow: "hidden",
										position: "relative",
										cursor: "pointer",
										transition: "transform 0.3s ease-in-out",
										"&:hover": { transform: "scale(1.05)" },
									}}
								>
									<motion.img
										src='/images/nosotros/nosotros2.png'
										alt='Retrato'
										style={{
											width: "100%",
											borderRadius: "8px",
											boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
										}}
									/>
								</Paper>
							</motion.div>
						</Box>
						<Box flex={7}>
							<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
									Valores de Nuestra Comunidad
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderRight: 5, px: 3 }}>
									En El Camino, valoramos la fe, la comunidad y el servicio. Creemos en vivir una vida de integridad y amor, reflejando los principios de Cristo en todas nuestras acciones. Nos
									comprometemos a servir a nuestra comunidad local y global, promoviendo la paz y la justicia.
								</Typography>
							</motion.div>
						</Box>
					</Stack>
				</Stack>
			</Box>
		</Box>
	);
};

export default Nosotros;
