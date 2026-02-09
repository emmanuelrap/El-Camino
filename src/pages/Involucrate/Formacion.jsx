import { Box, Stack, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { scrollToTop } from "../../utils/screen";
import { useAppContext } from "../../context/AppProvider";
import EncabezadoFormacion from "./components/EncabezadoFormacion";
import SliderImagesContainer from "../../components/containers/SliderImagesContainer";

const Nosotros = () => {
  // const { handleLoadPage } = useAppContext();

  // 🔥 PERSONALIZACION LOCAL
  const personalizacion = {
    texto3: "Nuestra Formación",
    texto4:
      "Creemos en una educación basada en valores sólidos y aprendizaje práctico.",
    texto5: "Formamos personas, no solo profesionales.",

    texto6: "Metodología",
    texto7:
      "Nuestra metodología combina teoría y práctica de forma equilibrada.",
    texto8: "Aprender haciendo es nuestra base.",

    texto9: "Experiencia",
    texto10: "Contamos con años de experiencia formando talento.",
    texto11: "La experiencia es nuestro mejor respaldo.",

    texto12: "Compromiso",
    texto13: "Estamos comprometidos con el crecimiento personal.",
    texto14: "Acompañamos cada proceso.",

    texto15: "Resultados",
    texto16: "Nuestros egresados son nuestro orgullo.",
    texto17: "El éxito habla por sí solo.",
    imagen1: "/images/eventos/eventoGrande.png",
    imagen2: [
      "/images/eventos/eventos3.png",
      "/images/nosotros/pastores_3.jpg",
      "/images/nosotros/pastores_principales2.jpg",
    ],
    imagen3: [
      "/images/eventos/eventos2.png",
      "/images/nosotros/Pastores_principales_2.jpg",
    ],
    imagen4: [
      "/images/mujeres/MUJERES.jpg",
      "/images/nosotros/pastores_principales.jpg",
    ],
    imagen5: ["/images/home/eventos.png"],
    imagen6: ["/images/home/INVOLUCRATE.jpg"],
  };

  const [ref1, inView1] = useInView({ threshold: 0.2 });
  const [ref2, inView2] = useInView({ threshold: 0.2 });
  const [ref3, inView3] = useInView({ threshold: 0.2 });
  const [ref4, inView4] = useInView({ threshold: 0.2 });
  const [ref5, inView5] = useInView({ threshold: 0.2 });

  const textVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const imageLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
  };

  const imageRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
  };

  useEffect(() => {
    scrollToTop();
    // handleLoadPage();
  }, []);

  return (
    <Box
      sx={{
        overflow: "hidden",
        position: "relative",
        background: "white",
        zIndex: 1,
        color: "#555",
        pb: 6,
      }}
    >
      <EncabezadoFormacion personalizacion={personalizacion} />

      <Box sx={{ maxWidth: 1100, mx: "auto", mt: 5 }}>
        <Stack spacing={10}>
          {/* SECCIÓN 1 */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            alignItems="center"
          >
            <Box flex={7}>
              <motion.div
                ref={ref1}
                initial="hidden"
                animate={inView1 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  mb={3}
                  textAlign="center"
                >
                  {personalizacion.texto3}
                </Typography>
                <Typography sx={{ fontSize: 18, borderLeft: 5, px: 3 }}>
                  {personalizacion.texto4}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 18,
                    borderLeft: 5,
                    px: 3,
                    fontStyle: "italic",
                  }}
                >
                  {personalizacion.texto5}
                </Typography>
              </motion.div>
            </Box>
            <Box flex={5}>
              <motion.div
                ref={ref1}
                initial="hidden"
                animate={inView1 ? "visible" : "hidden"}
                variants={imageRight}
              >
                <SliderImagesContainer
                  images={personalizacion.imagen2}
                  height={280}
                  width={400}
                />
              </motion.div>
            </Box>
          </Stack>

          {/* SECCIÓN 2 */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            alignItems="center"
          >
            <Box flex={5}>
              <motion.div
                ref={ref2}
                initial="hidden"
                animate={inView2 ? "visible" : "hidden"}
                variants={imageLeft}
              >
                <SliderImagesContainer
                  images={personalizacion.imagen3}
                  height={280}
                  width={400}
                />
              </motion.div>
            </Box>
            <Box flex={7}>
              <motion.div
                ref={ref2}
                initial="hidden"
                animate={inView2 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  mb={3}
                  textAlign="center"
                >
                  {personalizacion.texto6}
                </Typography>
                <Typography sx={{ fontSize: 18, borderRight: 5, px: 3 }}>
                  {personalizacion.texto7}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 18,
                    borderRight: 5,
                    px: 3,
                    fontStyle: "italic",
                  }}
                >
                  {personalizacion.texto8}
                </Typography>
              </motion.div>
            </Box>
          </Stack>

          {/* SECCIÓN 3 */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            alignItems="center"
          >
            <Box flex={7}>
              <motion.div
                ref={ref3}
                initial="hidden"
                animate={inView3 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  mb={3}
                  textAlign="center"
                >
                  {personalizacion.texto9}
                </Typography>
                <Typography sx={{ fontSize: 18, borderLeft: 5, px: 3 }}>
                  {personalizacion.texto10}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 18,
                    borderLeft: 5,
                    px: 3,
                    fontStyle: "italic",
                  }}
                >
                  {personalizacion.texto11}
                </Typography>
              </motion.div>
            </Box>
            <Box flex={5}>
              <motion.div
                ref={ref3}
                initial="hidden"
                animate={inView3 ? "visible" : "hidden"}
                variants={imageRight}
              >
                <SliderImagesContainer
                  images={personalizacion.imagen4}
                  height={280}
                  width={400}
                />
              </motion.div>
            </Box>
          </Stack>

          {/* SECCIÓN 4 */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            alignItems="center"
          >
            <Box flex={5}>
              <motion.div
                ref={ref4}
                initial="hidden"
                animate={inView4 ? "visible" : "hidden"}
                variants={imageLeft}
              >
                <SliderImagesContainer
                  images={personalizacion.imagen5}
                  height={280}
                  width={400}
                />
              </motion.div>
            </Box>
            <Box flex={7}>
              <motion.div
                ref={ref4}
                initial="hidden"
                animate={inView4 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  mb={3}
                  textAlign="center"
                >
                  {personalizacion.texto12}
                </Typography>
                <Typography sx={{ fontSize: 18, borderRight: 5, px: 3 }}>
                  {personalizacion.texto13}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 18,
                    borderRight: 5,
                    px: 3,
                    fontStyle: "italic",
                  }}
                >
                  {personalizacion.texto14}
                </Typography>
              </motion.div>
            </Box>
          </Stack>

          {/* SECCIÓN 5 */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            alignItems="center"
          >
            <Box flex={7}>
              <motion.div
                ref={ref5}
                initial="hidden"
                animate={inView5 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  mb={3}
                  textAlign="center"
                >
                  {personalizacion.texto15}
                </Typography>
                <Typography sx={{ fontSize: 18, borderLeft: 5, px: 3 }}>
                  {personalizacion.texto16}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 18,
                    borderLeft: 5,
                    px: 3,
                    fontStyle: "italic",
                  }}
                >
                  {personalizacion.texto17}
                </Typography>
              </motion.div>
            </Box>
            <Box flex={5}>
              <SliderImagesContainer
                images={personalizacion.imagen6}
                height={280}
                width={400}
              />
            </Box>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default Nosotros;
