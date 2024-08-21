import { Avatar, Box, Divider, Grid, Stack, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import usePersonalization from "../../hooks/usePersonalization";
import { scrollToTop } from "../../utils/screen";
import { useAppContext } from "../../context/AppProvider";
import SliderImagesContainer from "../../components/containers/SliderImagesContainer";

const MatrimoniosMob = () => {
	const { handleLoadPage } = useAppContext();
	const { personalizacion, setReload } = usePersonalization("MATRIMONIOS");
	const [ref1, inView1] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});
	const [ref2, inView2] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});
	const [ref3, inView3] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});
	const [ref4, inView4] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});
	const [ref5, inView5] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});
	const [ref6, inView6] = useInView({
		triggerOnce: false,
		threshold: 0.3,
	});

	const textVariants = {
		hidden: { opacity: 0, y: 25 },
		visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
	};

	const imageVariantsEntradaDerecha = {
		hidden: { opacity: 0, x: 50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};
	const imageVariantsEntradaIzquierda = {
		hidden: { opacity: 0, x: -50 },
		visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
	};

	useEffect(() => {
		handleLoadPage();
		scrollToTop();
	}, []);

	return (
		<Box sx={{ overflow: "hidden", position: "relative", background: "white", zIndex: 1 }}>
			<img src={personalizacion?.imagen1} style={{ width: "100%", height: "30vh", objectFit: "cover" }} />

			<Box
				sx={{
					width: "100%",
					backgroundColor: "#fafaf6",
					backgroundSize: "cover",
					backgroundPosition: "right",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
					px: 2,
				}}
			>
				{/* logo */}
				<img src={personalizacion?.imagen4} style={{ width: "400px", height: "auto", position: "absolute", top: "-12vh", right: "-23vh" }} />

				<Grid container sx={{ height: "auto", py: 5 }} spacing={2}>
					<Grid item xs={12}>
						<Box sx={{ textAlign: "center" }}>
							<motion.div ref={ref1} initial='hidden' animate={inView1 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='h5' sx={{ color: "#333", fontWeight: "bold" }}>
									{personalizacion?.texto1}
								</Typography>
							</motion.div>
							<motion.div ref={ref2} initial='hidden' animate={inView2 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='body1' sx={{ color: "#666", mt: 2 }}>
									{personalizacion?.texto2}
								</Typography>
							</motion.div>
							<motion.div ref={ref3} initial='hidden' animate={inView3 ? "visible" : "hidden"} variants={textVariants}>
								<Typography variant='body1' sx={{ color: "#666", mt: 2 }}>
									{personalizacion?.texto3}
								</Typography>
							</motion.div>
						</Box>
					</Grid>
					<Grid item xs={12}>
						<Box sx={{ textAlign: "center" }}>
							<motion.div ref={ref4} initial='hidden' animate={inView4 ? "visible" : "hidden"} variants={imageVariantsEntradaDerecha}>
								<SliderImagesContainer duration={3500} images={personalizacion?.imagen2} height={250} width='100%' />
							</motion.div>
						</Box>
					</Grid>
				</Grid>
			</Box>

			{/* SECCIÓN FECHAS */}
			<Grid container sx={{ backgroundColor: "#fae2e8", pb: 6 }} spacing={2}>
				<Grid item xs={12}>
					<Box sx={{ textAlign: "center", px: 2 }}>
						<motion.div ref={ref5} initial='hidden' animate={inView5 ? "visible" : "hidden"} variants={textVariants}>
							<Typography variant='h5' sx={{ color: "#333", fontWeight: "bold" }}>
								{personalizacion?.texto4}
							</Typography>

							<Box sx={{ mt: 3, color: "black", fontWeight: "bold" }}>
								{personalizacion?.fechas.map((fecha, index) => (
									<React.Fragment key={index}>
										{index !== 0 && <Divider sx={{ my: 1 }} />}
										<Typography>{fecha}</Typography>
									</React.Fragment>
								))}
							</Box>
						</motion.div>
					</Box>
				</Grid>
				<Grid item xs={12} sx={{ mx: 2 }}>
					<motion.div ref={ref6} initial='hidden' animate={inView6 ? "visible" : "hidden"} variants={imageVariantsEntradaIzquierda}>
						<SliderImagesContainer duration={3500} images={personalizacion?.imagen3} height={250} width='100%' />
					</motion.div>
				</Grid>
			</Grid>
		</Box>
	);
};

export default MatrimoniosMob;
