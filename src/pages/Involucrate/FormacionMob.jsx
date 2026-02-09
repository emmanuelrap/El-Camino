import { Box, Stack, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { scrollToTop } from "../../utils/screen";
import usePersonalization from "../../hooks/usePersonalization";
import { useAppContext } from "../../context/AppProvider";
import EncabezadoFormacion from "./components/EncabezadoFormacion";
import SliderImagesContainer from "../../components/containers/SliderImagesContainer";

const FormacionMob = () => {
  const { handleLoadPage, isInDesktop } = useAppContext();
  // const { personalizacion } = usePersonalization("FORMACION");
  const [ref1, inView1] = useInView({ triggerOnce: false, threshold: 0.2 });
  const [ref2, inView2] = useInView({ triggerOnce: false, threshold: 0.2 });
  const [ref3, inView3] = useInView({ triggerOnce: false, threshold: 0.2 });
  const [ref4, inView4] = useInView({ triggerOnce: false, threshold: 0.2 });
  const [ref5, inView5] = useInView({ triggerOnce: false, threshold: 0.2 });
  const [ref6, inView6] = useInView({ triggerOnce: false, threshold: 0.2 });
  const [ref7, inView7] = useInView({ triggerOnce: false, threshold: 0.2 });
  const [ref8, inView8] = useInView({ triggerOnce: false, threshold: 0.2 });
  const [ref9, inView9] = useInView({ triggerOnce: false, threshold: 0.2 });
  const [ref10, inView10] = useInView({ triggerOnce: false, threshold: 0.2 });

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

  useEffect(() => {
    scrollToTop();
    //	handleLoadPage();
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
      <EncabezadoFormacion
        personalizacion={personalizacion}
        isInDesktop={isInDesktop}
      />
      <Box sx={{ maxWidth: "100%", m: "auto", mt: 3, px: 2 }}>
        <Stack spacing={6}>
          {/* Sección 1 */}
          <Stack direction="column" spacing={2} sx={{ alignItems: "center" }}>
            <Box flex={7}>
              <motion.div
                ref={ref1}
                initial="hidden"
                animate={inView1 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", mb: 2, textAlign: "center" }}
                >
                  {personalizacion?.texto3}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderLeft: 3,
                    px: 2,
                  }}
                >
                  {personalizacion?.texto4}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderLeft: 3,
                    pt: 1,
                    px: 2,
                    fontStyle: "italic",
                  }}
                >
                  {personalizacion?.texto5}
                </Typography>
              </motion.div>
            </Box>
            <Box flex={5} sx={{ width: "100%", px: 2 }}>
              <motion.div
                ref={ref10}
                initial="hidden"
                animate={inView10 ? "visible" : "hidden"}
                variants={imageVariantsEntradaDerecha}
              >
                <SliderImagesContainer
                  duration={3500}
                  images={personalizacion?.imagen2}
                  height={200}
                  width="100%"
                />
              </motion.div>
            </Box>
          </Stack>

          {/* Sección 2 */}
          <Stack direction="column" spacing={2} sx={{ alignItems: "center" }}>
            <Box flex={7}>
              <motion.div
                ref={ref6}
                initial="hidden"
                animate={inView6 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", mb: 2, textAlign: "center" }}
                >
                  {personalizacion?.texto6}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderRight: 3,
                    px: 2,
                  }}
                >
                  {personalizacion?.texto7}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderRight: 3,
                    pt: 1,
                    px: 2,
                    fontStyle: "italic",
                  }}
                >
                  {personalizacion?.texto8}
                </Typography>
              </motion.div>
            </Box>
            <Box flex={5} sx={{ width: "100%", px: 2 }}>
              <motion.div
                ref={ref2}
                initial="hidden"
                animate={inView2 ? "visible" : "hidden"}
                variants={imageVariantsEntradaIzquierda}
              >
                <SliderImagesContainer
                  duration={3500}
                  images={personalizacion?.imagen3}
                  height={200}
                  width="100%"
                />
              </motion.div>
            </Box>
          </Stack>

          {/* Sección 3 */}
          <Stack
            direction="column"
            spacing={2}
            sx={{ alignItems: "center", width: "100%" }}
          >
            <Box flex={7} sx={{ width: "100%" }}>
              <motion.div
                ref={ref3}
                initial="hidden"
                animate={inView3 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", mb: 2, textAlign: "center" }}
                >
                  {personalizacion?.texto9}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderLeft: 3,
                    px: 2,
                  }}
                >
                  {personalizacion?.texto10}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderLeft: 3,
                    pt: 1,
                    px: 2,
                    fontStyle: "italic",
                  }}
                >
                  {personalizacion?.texto11}
                </Typography>
              </motion.div>
            </Box>
            <Box flex={5} sx={{ width: "100%", px: 2 }}>
              <motion.div
                ref={ref7}
                initial="hidden"
                animate={inView7 ? "visible" : "hidden"}
                variants={imageVariantsEntradaDerecha}
              >
                <SliderImagesContainer
                  duration={3500}
                  images={personalizacion?.imagen4}
                  height={200}
                  width="100%"
                />
              </motion.div>
            </Box>
          </Stack>

          {/* Sección 4 */}
          <Stack direction="column" spacing={2} sx={{ alignItems: "center" }}>
            <Box flex={7}>
              <motion.div
                ref={ref8}
                initial="hidden"
                animate={inView8 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", mb: 2, textAlign: "center" }}
                >
                  {personalizacion?.texto12}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderRight: 3,
                    px: 2,
                  }}
                >
                  {personalizacion?.texto13}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderRight: 3,
                    pt: 1,
                    px: 2,
                    fontStyle: "italic",
                  }}
                >
                  {personalizacion?.texto14}
                </Typography>
              </motion.div>
            </Box>
            <Box flex={5} sx={{ width: "100%", px: 2 }}>
              <motion.div
                ref={ref4}
                initial="hidden"
                animate={inView4 ? "visible" : "hidden"}
                variants={imageVariantsEntradaIzquierda}
              >
                <SliderImagesContainer
                  duration={3500}
                  images={personalizacion?.imagen3}
                  height={200}
                  width="100%"
                />
              </motion.div>
            </Box>
          </Stack>

          {/* Sección 5 */}
          <Stack
            direction="column"
            spacing={2}
            sx={{ alignItems: "center", pb: 5 }}
          >
            <Box flex={7}>
              <motion.div
                ref={ref9}
                initial="hidden"
                animate={inView9 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", mb: 2, textAlign: "center" }}
                >
                  {personalizacion?.texto15}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderLeft: 3,
                    px: 2,
                  }}
                >
                  {personalizacion?.texto16}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderLeft: 3,
                    pt: 1,
                    px: 2,
                    fontStyle: "italic",
                  }}
                >
                  {personalizacion?.texto17}
                </Typography>
              </motion.div>
            </Box>
            <Box flex={5} sx={{ width: "100%", px: 2 }}>
              <motion.div
                ref={ref5}
                initial="hidden"
                animate={inView5 ? "visible" : "hidden"}
                variants={imageVariantsEntradaDerecha}
              >
                <SliderImagesContainer
                  duration={3500}
                  images={personalizacion?.imagen6}
                  height={200}
                  width="100%"
                />
              </motion.div>
            </Box>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default FormacionMob;
