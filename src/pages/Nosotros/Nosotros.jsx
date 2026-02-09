import { Box, Stack, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Encabezado from "./components/Encabezado";
import { scrollToTop } from "../../utils/screen";
import { useAppContext } from "../../context/AppProvider";
import SliderImagesContainer from "../../components/containers/SliderImagesContainer";

const Nosotros = () => {
  const { handleLoadPage } = useAppContext();

  const personalizacion = {
    texto1: "Conoce más sobre nosotros",
    texto2: "Nuestra historia, misión y visión",

    imagen1: "/images/nosotros/nosotros.jpg",
    imagen3: "/images/nosotros/nosotros.jpg",
    imagen2: "/images/nosotros/nosotros2.png",
    imagen4: "/images/nosotros/nosotros3.png",
    texto3: "¿Quiénes somos?",
    texto4:
      "Somos una organización sin fines de lucro dedicada a brindar apoyo y recursos a personas en situación de vulnerabilidad. Nuestra misión es mejorar la calidad de vida de aquellos que más lo necesitan a través de programas de asistencia, educación y desarrollo comunitario.",
    texto5:
      "Creemos en la importancia de la solidaridad y el compromiso social para construir un mundo más justo y equitativo.",
    texto6: "Nuestra historia",
    texto7:
      "Fundada en 2010, nuestra organización ha crecido significativamente gracias al apoyo de nuestra comunidad.",
    texto8:
      "A lo largo de los años, hemos implementado diversos programas que han beneficiado a miles de personas.",
    texto9: "Nuestra visión",
    texto10:
      "Aspiramos a ser una organización líder en el ámbito de la asistencia social.",
    texto11:
      "Creemos que juntos podemos lograr un cambio significativo y duradero.",
  };

  // ✅ ARRAYS DE IMÁGENES PARA LOS SLIDERS
  const sliders = {
    seccion1: [
      personalizacion.imagen2,
      "/images/nosotros/fundadores.jpg",
      "Pastores_principales_2.jpg",
    ],
    seccion2: [
      personalizacion.imagen3,
      "/images/nosotros/pastores_3.jpg",
      "pastores_principales.jpg",
    ],
    seccion3: [
      personalizacion.imagen4,
      "/images/nosotros/pastores.jpg",
      "/images/home/ninos.jpg",
    ],
  };

  const [ref1, inView1] = useInView({ threshold: 0.2 });
  const [ref2, inView2] = useInView({ threshold: 0.2 });
  const [ref3, inView3] = useInView({ threshold: 0.2 });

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
      }}
    >
      <Encabezado personalizacion={personalizacion} />

      <Box sx={{ maxWidth: 1100, m: "auto", mt: 5 }}>
        <Stack spacing={10}>
          {/* SECCIÓN 1 */}
          <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
            <Box flex={7}>
              <motion.div
                ref={ref1}
                initial="hidden"
                animate={inView1 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 3 }}>
                  {personalizacion.texto3}
                </Typography>
                <Typography sx={{ fontSize: 18, textAlign: "justify" }}>
                  {personalizacion.texto4}
                </Typography>
                <Typography sx={{ fontSize: 18, fontStyle: "italic", mt: 1 }}>
                  {personalizacion.texto5}
                </Typography>
              </motion.div>
            </Box>

            <Box flex={5}>
              <motion.div
                initial="hidden"
                animate={inView1 ? "visible" : "hidden"}
                variants={imageRight}
              >
                <SliderImagesContainer
                  duration={3500}
                  images={sliders.seccion1}
                  height={280}
                  width={400}
                />
              </motion.div>
            </Box>
          </Stack>

          {/* SECCIÓN 2 */}
          <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
            <Box flex={5}>
              <motion.div
                ref={ref2}
                initial="hidden"
                animate={inView2 ? "visible" : "hidden"}
                variants={imageLeft}
              >
                <SliderImagesContainer
                  duration={3500}
                  images={sliders.seccion2}
                  height={280}
                  width={400}
                />
              </motion.div>
            </Box>

            <Box flex={7}>
              <motion.div
                initial="hidden"
                animate={inView2 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 3 }}>
                  {personalizacion.texto6}
                </Typography>
                <Typography sx={{ fontSize: 18 }}>
                  {personalizacion.texto7}
                </Typography>
                <Typography sx={{ fontSize: 18, fontStyle: "italic", mt: 1 }}>
                  {personalizacion.texto8}
                </Typography>
              </motion.div>
            </Box>
          </Stack>

          {/* SECCIÓN 3 */}
          <Stack direction={{ xs: "column", md: "row" }} spacing={4} pb={5}>
            <Box flex={7}>
              <motion.div
                ref={ref3}
                initial="hidden"
                animate={inView3 ? "visible" : "hidden"}
                variants={textVariants}
              >
                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 3 }}>
                  {personalizacion.texto9}
                </Typography>
                <Typography sx={{ fontSize: 18 }}>
                  {personalizacion.texto10}
                </Typography>
                <Typography sx={{ fontSize: 18, fontStyle: "italic", mt: 1 }}>
                  {personalizacion.texto11}
                </Typography>
              </motion.div>
            </Box>

            <Box flex={5}>
              <motion.div
                initial="hidden"
                animate={inView3 ? "visible" : "hidden"}
                variants={imageRight}
              >
                <SliderImagesContainer
                  duration={3500}
                  images={sliders.seccion3}
                  height={280}
                  width={400}
                />
              </motion.div>
            </Box>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default Nosotros;
