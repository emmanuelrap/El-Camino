import { Box, Stack, Typography, Paper } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { scrollToTop } from "../../utils/screen";
import usePersonalization from "../../hooks/usePersonalization";
import { useAppContext } from "../../context/AppProvider";
import EncabezadoFormacion from "./components/EncabezadoFormacion";
import SliderImagesContainer from "../../components/containers/SliderImagesContainer";

const Nosotros = () => {
	const { handleLoadPage } = useAppContext();
	const { personalizacion, setReload } = usePersonalization("FORMACION");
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
	const [ref5, inView5] = useInView({
		triggerOnce: false,
		threshold: 0.2,
	});

	const textVariants = {
		hidden: { opacity: 0, y: 25 },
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
		handleLoadPage();
	}, []);

	return (
		<Box
			sx={{
				overflow: "hidden",
				position: "relative",
				background: "white",
				zIndex: 1,
				color: "#555",
			}}
		>
			<EncabezadoFormacion personalizacion={personalizacion} />
			<Box sx={{ maxWidth: 1100, m: "auto", mt: 5 }}>
				<Stack spacing={10}>
					{/* Seccion 1 */}
					<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center" }}>
						<Box flex={7}>
							<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
									{personalizacion?.texto3}
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderLeft: 5, px: 3 }}>
									{personalizacion?.texto4}
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderLeft: 5, pt: 1, px: 3, fontStyle: "italic" }}>
									{personalizacion?.texto5}
								</Typography>
							</motion.div>
						</Box>
						<Box flex={5}>
							<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
								<SliderImagesContainer duration={3500} images={personalizacion?.imagen2} height={280} width={400} />
							</motion.div>
						</Box>
					</Stack>

					{/* Seccion 2 */}
					<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center" }}>
						<Box flex={5}>
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
								<SliderImagesContainer duration={3500} images={personalizacion?.imagen3} height={280} width={400} />
							</motion.div>
						</Box>
						<Box flex={7}>
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
									{personalizacion?.texto6}
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderRight: 5, px: 3 }}>
									{personalizacion?.texto7}
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderRight: 5, pt: 1, px: 3, fontStyle: "italic" }}>
									{personalizacion?.texto8}
								</Typography>
							</motion.div>
						</Box>
					</Stack>

					{/* Seccion 3 */}
					<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center", pb: 5 }}>
						<Box flex={7}>
							<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
									{personalizacion?.texto9}
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderLeft: 5, px: 3 }}>
									{personalizacion?.texto10}
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderLeft: 5, pt: 1, px: 3, fontStyle: "italic" }}>
									{personalizacion?.texto11}
								</Typography>
							</motion.div>
						</Box>
						<Box flex={5}>
							<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
								<SliderImagesContainer duration={3500} images={personalizacion?.imagen4} height={280} width={400} />
							</motion.div>
						</Box>
					</Stack>
					{/* Seccion 4 */}
					<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center" }}>
						<Box flex={5}>
							<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
								<SliderImagesContainer duration={3500} images={personalizacion?.imagen5} height={280} width={400} />
							</motion.div>
						</Box>
						<Box flex={7}>
							<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
									{personalizacion?.texto12}
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderRight: 5, px: 3 }}>
									{personalizacion?.texto13}
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderRight: 5, pt: 1, px: 3, fontStyle: "italic" }}>
									{personalizacion?.texto14}
								</Typography>
							</motion.div>
						</Box>
					</Stack>

					{/* Seccion 5 */}
					<Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ alignItems: "center", pb: 5 }}>
						<Box flex={7}>
							<motion.div ref={ref5} initial='hidden' animate={inView5 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h4' sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
									{personalizacion?.texto15}
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderLeft: 5, px: 3 }}>
									{personalizacion?.texto16}
								</Typography>
								<Typography variant='body1' sx={{ fontSize: 18, textAlign: "justify", borderLeft: 5, pt: 1, px: 3, fontStyle: "italic" }}>
									{personalizacion?.texto17}
								</Typography>
							</motion.div>
						</Box>
						<Box flex={5}>
							<SliderImagesContainer duration={3500} images={personalizacion?.imagen6} height={280} width={400} />
						</Box>
					</Stack>
				</Stack>
			</Box>
		</Box>
	);
};

export default Nosotros;
