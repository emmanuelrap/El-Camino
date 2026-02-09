import { Box, Stack, Typography, Avatar } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import EncabezadoMob from "./components/EncabezadoMob";
import { scrollToTop } from "../../utils/screen";
import usePersonalization from "../../hooks/usePersonalization";
import { useAppContext } from "../../context/AppProvider";
import SliderImagesContainer from "../../components/containers/SliderImagesContainer";

const NosotrosMob = () => {
  const { handleLoadPage } = useAppContext();
  // const { personalizacion } = usePersonalization("NOSOTROS");

  const personalizacion = {
    // Encabezado
    texto1: "Conoce más sobre nosotros",
    texto2: "Nuestra historia, misión y visión",

    imagen1: "/images/nosotros/nosotros.jpg",

    // Sección 1
    texto3: "¿Quiénes somos?",
    texto4:
      "Somos una organización sin fines de lucro dedicada a brindar apoyo y recursos a personas en situación de vulnerabilidad. Nuestra misión es mejorar la calidad de vida de aquellos que más lo necesitan a través de programas de asistencia, educación y desarrollo comunitario.",
    texto5:
      "Creemos en la importancia de la solidaridad y el compromiso social para construir un mundo más justo y equitativo.",

    imagen2: [
      "/images/nosotros/nosotros2.png",
      "/images/nosotros/nosotros.jpg",
    ],

    // Sección 2
    texto6: "Nuestra historia",
    texto7:
      "Fundada en 2010, nuestra organización ha crecido significativamente gracias al apoyo de nuestra comunidad.",
    texto8:
      "A lo largo de los años, hemos implementado diversos programas que han beneficiado a miles de personas.",

    imagen3: [
      "/images/nosotros/nosotros.jpg",
      "/images/nosotros/nosotros3.png",
    ],

    // Sección 3
    texto9: "Nuestra visión",
    texto10:
      "Aspiramos a ser una organización líder en el ámbito de la asistencia social.",
    texto11:
      "Creemos que juntos podemos lograr un cambio significativo y duradero.",

    imagen4: [
      "/images/nosotros/nosotros3.png",
      "/images/nosotros/nosotros2.png",
    ],
  };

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
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const imageVariantsEntradaIzquierda = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1 } },
  };

  const imageVariantsEntradaDerecha = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1 } },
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
      <EncabezadoMob personalizacion={personalizacion} isInDesktop={false} />
      <Box sx={{ maxWidth: 1100, m: "auto", mt: 2, padding: 2 }}>
        <Stack spacing={5}>
          {/* Seccion 1 */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{ alignItems: "center" }}
          >
            <Box flex={1}>
              <motion.div
                ref={ref1}
                initial="hidden"
                animate={inView1 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    textAlign: { xs: "center", md: "left" },
                  }}
                >
                  {personalizacion?.texto3}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderLeft: 5,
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
                    borderLeft: 5,
                    px: 2,
                    fontStyle: "italic",
                    pt: 1,
                  }}
                >
                  {personalizacion?.texto5}
                </Typography>
              </motion.div>
            </Box>
            <Box flex={1} sx={{ width: "100%", px: 2 }}>
              <motion.div
                ref={ref2}
                initial="hidden"
                animate={inView2 ? "visible" : "hidden"}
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

          {/* Seccion 2 */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{ alignItems: "center", mt: 5 }}
          >
            <Box flex={1}>
              <motion.div
                ref={ref3}
                initial="hidden"
                animate={inView3 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    textAlign: { xs: "center", md: "left" },
                  }}
                >
                  {personalizacion?.texto6}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderRight: 5,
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
                    borderRight: 5,
                    px: 2,
                    fontStyle: "italic",
                    pt: 1,
                  }}
                >
                  {personalizacion?.texto8}
                </Typography>
              </motion.div>
            </Box>{" "}
            <Box flex={1} sx={{ width: "100%", px: 2 }}>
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

          {/* Seccion 3 */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{ alignItems: "center", pb: 5, mt: 5 }}
          >
            <Box flex={1}>
              <motion.div
                ref={ref5}
                initial="hidden"
                animate={inView5 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    textAlign: { xs: "center", md: "left" },
                  }}
                >
                  {personalizacion?.texto9}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    textAlign: "justify",
                    borderLeft: 5,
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
                    borderLeft: 5,
                    px: 2,
                    fontStyle: "italic",
                    pt: 1,
                  }}
                >
                  {personalizacion?.texto11}
                </Typography>
              </motion.div>
            </Box>
            <Box flex={1} sx={{ width: "100%", px: 2 }}>
              <motion.div
                ref={ref6}
                initial="hidden"
                animate={inView6 ? "visible" : "hidden"}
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
        </Stack>
      </Box>
    </Box>
  );
};

export default NosotrosMob;
