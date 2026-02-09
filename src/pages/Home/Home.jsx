import React, { useState, useRef, useEffect } from "react";
import AutoPlayLocalVideoCentro from "../../components/containers/AutoPlayLocalVideoCentro";
import { Box, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Seccion2 from "./secciones/Seccion2";
import Seccion3 from "./secciones/Seccion3";
import Seccion4 from "./secciones/Seccion4";
import ContenedorGiratorio from "../../components/containers/ContenedorGiratorio";
import usePersonalization from "../../hooks/usePersonalization";
import { useParams } from "react-router-dom";
import { useAppContext } from "../../context/AppProvider";
import { scrollToTop } from "../../utils/screen";

const Home = ({ isInDesktop }) => {
  const { handleLoadPage, isFirstLoadingApp } = useAppContext();
  //   const { personalizacion } = usePersonalization("INICIO");
  const personalizacion = {
    texto2: "Sí y Amén",
    texto1: "Iglesia El Camino",
    texto3:
      "Somos una comunidad de personas que han experimentado el amor de Dios y han decidido seguir a Jesús como su camino, verdad y vida. Nuestro propósito es glorificar a Dios, edificar a las personas y alcanzar a nuestra ciudad con el mensaje de salvación y esperanza que se encuentra en Cristo.",
    texto4: "",
    texto5: "Iglesia El Camino",
    img1: "url(/images/home/PORTADA.jpg)",
  };
  const { restOfUrl } = useParams();

  // Refs para las secciones
  const seccion2Ref = useRef(null);

  // ANIMACIONES
  const [ref1, inView1] = useInView({ threshold: 0.3 });
  const [ref2, inView2] = useInView({ threshold: 0.3 });
  const [ref3, inView3] = useInView({ threshold: 0.3 });
  const [ref4, inView4] = useInView({ threshold: 0.3 });
  const [ref5, inView5] = useInView({ threshold: 0.3 });

  const textVariants1 = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0 } },
  };

  const textVariants2 = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
  };

  const textVariants3 = {
    hidden: { opacity: 0, y: 100 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
  };

  useEffect(() => {
    if (restOfUrl === "horarios") {
      if (seccion2Ref.current) {
        const scrollToPosition = 1600;

        window.scrollTo({
          top: scrollToPosition,
          behavior: "smooth",
        });
      }
    }
  }, [restOfUrl]);

  useEffect(() => {
    if (!isFirstLoadingApp) handleLoadPage();
    scrollToTop();
  }, []);

  return (
    <Box sx={{ background: "#000" }}>
      {/* // <Box
        //   sx={{
        //     height: "120vh",

        //     position: "relative",
        //     zIndex: 1,
        //   }}
        // >
        //   <AutoPlayLocalVideoCentro videoSrc={personalizacion?.video1} />
        // </Box>
       */}
      <Box
        sx={{
          height: "120vh",
          objectFit: "cover",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            position: "relative",
            alignItems: "center",
            height: "120vh",
            objectFit: "cover",
            px: { xs: 2, md: 5 },
            backgroundImage: personalizacion?.img1,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            overflow: "hidden",
          }}
        >
          <Box
            position="absolute"
            top="0"
            left="0"
            width="100%"
            height="100%"
            sx={{
              background: "rgba(0, 0, 0, 0.2)",
              zIndex: 1,
            }}
          />

          <Stack
            direction="column"
            justifyContent="center"
            alignItems="center"
            sx={{ height: "100%", position: "relative", zIndex: 2, mt: "5%" }}
          >
            <motion.div
              ref={ref1}
              initial="hidden"
              animate={inView1 ? "visible" : "hidden"}
              variants={textVariants1}
            >
              <Typography
                variant="h3"
                sx={{
                  color: "white",
                  textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
                  textAlign: "center",
                }}
              >
                {personalizacion?.texto1}
              </Typography>
            </motion.div>
            <motion.div
              ref={ref2}
              initial="hidden"
              animate={inView2 ? "visible" : "hidden"}
              variants={textVariants2}
            >
              <Typography
                sx={{
                  color: "#eee",
                  fontWeight: "bold",
                  textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
                  fontSize: "9rem",
                  textAlign: "center",
                }}
              >
                {personalizacion?.texto2}
              </Typography>
            </motion.div>
          </Stack>
          {/* IMAGEN GIRATORIA */}
          <ContenedorGiratorio
            imageUrl="https://firebasestorage.googleapis.com/v0/b/el-camino-db48b.appspot.com/o/images%2Fapp%2Fcirculo_vector_2.png?alt=media&token=c54e6cef-7631-490d-8f41-84d982715bb5"
            top="30%"
            left="-160px"
            width={300}
            height={300}
          />
        </Box>
      </Box>

      {/* SECCION 1 */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          background: "white",
        }}
      >
        <Box sx={{ maxWidth: 1200, m: "auto", py: 8 }}>
          <Stack
            direction={"column"}
            sx={{ mx: "auto", textAlign: "center", maxWidth: 800 }}
          >
            <motion.div
              ref={ref3}
              initial="hidden"
              animate={inView3 ? "visible" : "hidden"}
              variants={textVariants1}
            >
              <Typography
                sx={{ pt: 5, pb: 5, fontSize: "1.4rem", color: "#E2b753" }}
              >
                {personalizacion?.texto3}
              </Typography>
            </motion.div>
            <motion.div
              ref={ref4}
              initial="hidden"
              animate={inView4 ? "visible" : "hidden"}
              variants={textVariants2}
            >
              <Typography sx={{ pb: 5, fontSize: "1.2rem" }}>
                {personalizacion?.texto4}
              </Typography>
            </motion.div>
            <motion.div
              ref={ref5}
              initial="hidden"
              animate={inView5 ? "visible" : "hidden"}
              variants={textVariants3}
            >
              <Typography
                sx={{
                  fontFamily: "Distant Stroke",
                  fontSize: "2.4rem",
                  fontWeight: "bold",
                  color: "#333",
                }}
              >
                {personalizacion?.texto5}
              </Typography>
            </motion.div>
          </Stack>
        </Box>
        {/* 4 Imagenes */}
        <Box ref={seccion2Ref}>
          <Seccion2 personalizacion={personalizacion} />
        </Box>
        {/* HORARIOS */}
        <Seccion3 personalizacion={personalizacion} isInDesktop={true} />
        {/* CEDEs */}
        <Seccion4 personalizacion={personalizacion} />
      </Box>
    </Box>
  );
};

export default Home;
