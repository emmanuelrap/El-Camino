import {
  Avatar,
  Box,
  Grid,
  IconButton,
  Link,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import ContenedorVideo from "../../components/containers/ContenedorVideo";
import { scrollToTop } from "../../utils/screen";
import usePersonalization from "../../hooks/usePersonalization";
import { useAppContext } from "../../context/AppProvider";
import FacebookIcon from "@mui/icons-material/Facebook";

const Ninos = () => {
  // const { handleLoadPage } = useAppContext();
  // const { setReload } = usePersonalization("NINOS");
  const [isMuted, setIsMuted] = useState(true);
  const [rotation, setRotation] = useState(0);
  const [rotation2, setRotation2] = useState(0);

  const personalizacion = {
    imagen1: "/images/home/ninos.jpg",

    texto1: "Ministerio Infantil",
    texto2: "Kingdom Kids",

    texto3: "Aprender Jugando",
    texto4: "Formación Bíblica",
    texto5: "Enseñamos principios bíblicos de forma divertida y práctica.",

    texto6: "Valores",
    texto7: "Amor y Respeto",
    texto8: "Fomentamos valores cristianos desde temprana edad.",

    texto9: "Creatividad",
    texto10: "Exploración",
    texto11: "Los niños desarrollan su creatividad en un ambiente seguro.",

    texto12: "Comunidad",
    texto13: "Familia",
    texto14: "Creamos lazos fuertes entre niños y familias.",

    texto15: "Devocional Infantil",
    texto16: "Acompaña a tus hijos con mensajes llenos de fe y esperanza.",
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prevRotation) => (prevRotation === 0 ? 20 : 0));
    }, 1000);

    return () => clearInterval(interval); // Limpia el intervalo al desmontar el componente
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation2((prevRotation) => (prevRotation === 0 ? 40 : 0));
    }, 1000);

    return () => clearInterval(interval); // Limpia el intervalo al desmontar el componente
  }, []);

  useEffect(() => {
    // handleLoadPage();
    scrollToTop();
  }, []);

  const [ref1, inView1] = useInView({
    triggerOnce: false,
    threshold: 0.2, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
  });
  const [ref2, inView2] = useInView({
    triggerOnce: false,
    threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
  });
  const [ref3, inView3] = useInView({
    triggerOnce: false,
    threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
  });

  const [ref4, inView4] = useInView({
    triggerOnce: false,
    threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
  });

  const [ref5, inView5] = useInView({
    triggerOnce: false,
    threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
  });

  const [ref6, inView6] = useInView({
    triggerOnce: false,
    threshold: 0.3, // que gorcentaje del elemento debe estar en pantalla para aplicar su vizualización
  });

  const textVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const textVariants2 = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
  };

  const imageVariantsEntradaIzquierda = {
    hidden: { opacity: 1, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1 } },
  };

  const imageVariantsEntradaDerecha = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };
  return (
    <Box
      sx={{
        overflow: "hidden",
        position: "relative",
        background: "white",
        zIndex: 1,
      }}
    >
      <img
        src={personalizacion?.imagen1}
        style={{
          width: "100%",
          height: "105vh",
          zIndex: 99,
        }}
      />
      <img
        src="/icons/ninos/kingdom_icon_23.png"
        style={{
          width: "200px",
          height: "auto",
          position: "absolute",
          top: "5vh",
          right: "5vh",
        }}
      />

      {/* Contenido con texto */}
      <Box
        position="absolute"
        transform="translate(-50%, -50%)" // Ajuste para centrar verticalmente y hacia la izquierda
        top="80vh"
        left="1%"
        textAlign="center"
        sx={{
          color: "white",
          //	backgroundColor: "rgba(0, 0, 0, 0.6)",

          borderRadius: 1,
          zIndex: 3,
        }}
      >
        <motion.div
          ref={ref1}
          initial="hidden"
          animate={inView1 ? "visible" : "hidden"}
          variants={imageVariantsEntradaIzquierda}
        >
          <Typography
            sx={{
              color: "white",
              textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
              fontSize: "2rem",
              textAlign: "left",
              mb: -2,
              ml: 0.3,
            }}
          >
            {personalizacion?.texto1}
          </Typography>
        </motion.div>{" "}
        <motion.div
          ref={ref1}
          initial="hidden"
          animate={inView1 ? "visible" : "hidden"}
          variants={textVariants2}
        >
          <Typography
            variant="h2"
            sx={{
              color: "white",
              fontWeight: "bold",
              textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
              fontSize: "5rem",
            }}
          >
            {personalizacion?.texto2}
          </Typography>
        </motion.div>
      </Box>

      {/* -------- primeras 2 columnas----------*/}
      <Grid
        container
        spacing={2}
        alignItems="flex-start"
        sx={{
          pt: 15,
          backgroundColor: "#fff",
          color: "#333",
          position: "relative",
        }}
      >
        <Grid item xs={2}></Grid>
        <Grid item xs={3.5}>
          <motion.div
            ref={ref2}
            initial="hidden"
            animate={inView2 ? "visible" : "hidden"}
            variants={imageVariantsEntradaIzquierda}
          >
            <motion.img
              src="/icons/ninos/kingdom_icon_23.png"
              height={180}
              width={"auto"}
              style={{
                display: "block",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            />
            <Typography variant="h4" sx={{ fontWeight: "bold", mt: 3 }}>
              {personalizacion?.texto3}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 3, ml: 1 }}>
              {personalizacion?.texto4}
            </Typography>
            <Typography
              sx={{ textAlign: "left", fontSize: "1.4rem", lineHeight: 1.2 }}
            >
              {personalizacion?.texto5}
            </Typography>
          </motion.div>
        </Grid>
        <Grid item xs={1}></Grid>
        <Grid item xs={3.5}>
          <motion.div
            ref={ref2}
            initial="hidden"
            animate={inView2 ? "visible" : "hidden"}
            variants={textVariants}
          >
            <motion.img
              src="/icons/ninos/kingdom_icon_23.png"
              height={180}
              width={"auto"}
              style={{
                display: "block",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            />
            <Typography variant="h4" sx={{ fontWeight: "bold", mt: 3 }}>
              {personalizacion?.texto6}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 3, ml: 1 }}>
              {personalizacion?.texto7}
            </Typography>
            <Typography
              sx={{ textAlign: "left", fontSize: "1.4rem", lineHeight: 1.2 }}
            >
              {personalizacion?.texto8}
            </Typography>
          </motion.div>
        </Grid>
        {/* ============ I C O N O S ================ */}
        <Box
          // FIGURA VERDE ARR-DER
          component="img"
          src="/icons/ninos/kingdom_icon(4).png"
          sx={{
            position: "absolute",
            top: "-10vh",
            right: "-68vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "150vh",
            rotate: "20deg",
            zIndex: 1,
          }}
        />
        <Box
          // LISTON ARR-DER
          component="img"
          src="/icons/ninos/kingdom_icon(25).png"
          sx={{
            position: "absolute",
            top: "-10vh",
            right: "-60vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "120vh",
            rotate: "-20deg",
            zIndex: 2,
          }}
        />

        <Box
          // LISTON INF-IZ
          component="img"
          src="/icons/ninos/kingdom_icon(25).png"
          sx={{
            position: "absolute",
            top: "210vh",
            left: "-50vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "100vh",
            zIndex: 2,
          }}
        />
        <Box
          // resorte naranja MED-izq
          component="img"
          src="/icons/ninos/kingdom_icon(12).png"
          sx={{
            position: "absolute",
            top: "225vh",
            left: "-0vh",
            width: "auto",
            height: "30vh",
            rotate: `${rotation2}deg`,
            zIndex: 2,
          }}
        />

        <Box
          // cara ARR-DER
          component="img"
          src="/icons/ninos/kingdom_icon(9).png"
          sx={{
            position: "absolute",
            top: "10vh",
            right: "-10vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "60vh",
            rotate: `${rotation2 - 0}deg`,
            zIndex: 2,
          }}
        />

        <Box
          // Curva negra MED-DER
          component="img"
          src="/icons/ninos/kingdom_icon(13).png"
          sx={{
            position: "absolute",
            top: "105vh",
            right: "-20vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "40vh",
            rotate: "-20deg",
            zIndex: 2,
          }}
        />
        <Box
          //  foco   MED-DER
          component="img"
          src="/icons/ninos/kingdom_icon(11).png"
          sx={{
            position: "absolute",
            top: "175vh",
            right: "-5vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "30vh",
            rotate: "0deg",
            zIndex: 2,
          }}
        />
        <Box
          // resorte naranja MED-DER
          component="img"
          src="/icons/ninos/kingdom_icon(21).png"
          sx={{
            position: "absolute",
            top: "130vh",
            right: "-20vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "50vh",
            rotate: `${rotation2}deg`,
            zIndex: 2,
          }}
        />

        {/* asterisco azul */}
        <Box
          component="img"
          src="/icons/ninos/kingdom_icon(17).png"
          sx={{
            position: "absolute",
            top: "285vh",
            right: "10vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "18vh",
            rotate: `${rotation + 180}deg`,
            zIndex: 2,
          }}
        />

        <Box
          // cosa amarailla INF-DER 2
          component="img"
          src="/icons/ninos/kingdom_icon(27).png"
          sx={{
            position: "absolute",
            top: "260vh",
            right: "-20vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "90vh",
            rotate: "23.5deg",
            zIndex: 2,
          }}
        />
        <Box
          // corona INF-IZQ
          component="img"
          src="/icons/ninos/kingdom_icon(15).png"
          sx={{
            position: "absolute",
            top: "170vh",
            left: "3vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "25vh",
            rotate: `${rotation2 - 20}deg`,
            zIndex: 2,
          }}
        />
        <Box
          // cosa naranja INF-IZQ 1
          component="img"
          src="/icons/ninos/kingdom_icon(6).png"
          sx={{
            position: "absolute",
            top: "250vh",
            left: "-40vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "75vh",
            rotate: "80deg",
            zIndex: 2,
          }}
        />

        <Box
          // crayola INF-IZQ
          component="img"
          src="/icons/ninos/kingdom_icon(10).png"
          sx={{
            position: "absolute",
            top: "300vh",
            left: "50vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "30vh",
            rotate: "20deg",
            zIndex: 2,
          }}
        />

        <Box
          // exclamacion INF-IZQ
          component="img"
          src="/icons/ninos/kingdom_icon(2).png"
          sx={{
            position: "absolute",
            top: "290vh",
            left: "73vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "18vh",
            rotate: `${rotation}deg`,
            zIndex: 2,
          }}
        />

        <Box
          // liston MED-IZQ
          component="img"
          src="/icons/ninos/kingdom_icon(26).png"
          sx={{
            position: "absolute",
            top: "60vh",
            left: "-100vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "140vh",
            rotate: "0deg",
            zIndex: 2,
          }}
        />

        <Box
          // curva MED-IZQ
          component="img"
          src="/icons/ninos/kingdom_icon(20).png"
          sx={{
            position: "absolute",
            top: "100vh",
            left: "0vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "35vh",
            rotate: `${rotation - 20}deg`,
            zIndex: 2,
          }}
        />

        <Box
          // mancha amarilla  ARR-IZQ
          component="img"
          src="/icons/ninos/kingdom_icon(7).png"
          sx={{
            position: "absolute",
            top: "-5vh",
            left: "-50vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "90vh",
            rotate: "0deg",
            zIndex: 2,
          }}
        />

        {/* //flecha bnegra */}
        <Box
          component="img"
          src="/icons/ninos/kingdom_icon(8).png"
          sx={{
            position: "absolute",
            top: "-10vh",
            left: "5vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "50vh",
            rotate: `${rotation + 120}deg`,
            zIndex: 2,
          }}
        />

        <Box
          // mancha azul   ARR-IZQ
          component="img"
          src="/icons/ninos/kingdom_icon(5).png"
          sx={{
            position: "absolute",
            top: "-7vh",
            left: "80vh",
            width: "auto", // ajusta el tamaño según sea necesario
            height: "40vh",
            rotate: "0deg",
            zIndex: 2,
          }}
        />
      </Grid>
      {/* -------- segundas 2 columnas----------*/}
      <Grid
        container
        spacing={2}
        alignItems="flex-start"
        sx={{ pt: 5, backgroundColor: "#fff", color: "#333" }}
      >
        <Grid item xs={2}></Grid>
        <Grid item xs={3.5}>
          <motion.div
            ref={ref3}
            initial="hidden"
            animate={inView3 ? "visible" : "hidden"}
            variants={imageVariantsEntradaIzquierda}
          >
            <motion.img
              src="/icons/ninos/kingdom_icon_23.png"
              height={180}
              width={"auto"}
              style={{
                display: "block",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            />
            <Typography variant="h4" sx={{ fontWeight: "bold", mt: 3 }}>
              {personalizacion?.texto9}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 3, ml: 1 }}>
              {personalizacion?.texto10}
            </Typography>
            <Typography
              sx={{ textAlign: "left", fontSize: "1.4rem", lineHeight: 1.2 }}
            >
              {personalizacion?.texto11}
            </Typography>
          </motion.div>
        </Grid>
        <Grid item xs={1}></Grid>
        <Grid item xs={3.5}>
          <motion.div
            ref={ref3}
            initial="hidden"
            animate={inView3 ? "visible" : "hidden"}
            variants={textVariants}
          >
            <motion.img
              src="/icons/ninos/kingdom_icon_23.png"
              height={180}
              width={"auto"}
              style={{
                display: "block",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            />
            <Typography variant="h4" sx={{ fontWeight: "bold", mt: 3 }}>
              {personalizacion?.texto12}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 3, ml: 1 }}>
              {personalizacion?.texto13}
            </Typography>
            <Typography
              sx={{ textAlign: "left", fontSize: "1.4rem", lineHeight: 1.2 }}
            >
              {personalizacion?.texto14}
            </Typography>
          </motion.div>
        </Grid>
      </Grid>

      <Box sx={{ height: "80px", width: "100%", background: "#fff" }}></Box>
      {/* ------ Devocional ------- */}
      <Grid
        container
        spacing={2}
        alignItems="center"
        sx={{ pt: 5, pb: 20, backgroundColor: "#fff", color: "#111" }}
      >
        <Grid item xs={2} />
        <Grid item xs={4} sx={{ textAlign: "center" }}>
          <motion.div
            ref={ref6}
            initial="hidden"
            animate={inView6 ? "visible" : "hidden"}
            variants={textVariants}
          >
            <Typography variant="h4" textAlign={"left"}>
              <strong>{personalizacion?.texto15}</strong>
            </Typography>
            <br />
            <Typography
              align="center"
              textAlign={"left"}
              sx={{ fontSize: "1.3rem", lineHeight: 1.2 }}
            >
              {personalizacion?.texto16}
            </Typography>
            <br />
            <Tooltip title="Visitar página de Facebook" arrow>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1} // Espacio entre el texto y el icono
                sx={{
                  "&:hover": {
                    opacity: 0.8, // Añade un efecto al pasar el mouse
                    transition: "opacity 0.3s ease",
                  },
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: "bold",
                    fontSize: "1.2rem",
                    color: "#545254",
                    rotate: rotation == 0 ? "-3deg" : "3deg",
                  }}
                >
                  Síguenos en
                </Typography>
                <Link
                  href="https://www.facebook.com/share/vkhGrkHL5Uq6YURe/?mibextid=LQQJ4d"
                  target="_blank"
                  rel="noopener noreferrer"
                  underline="none"
                >
                  <IconButton
                    sx={{
                      bgcolor: rotation == 0 ? "#44f313" : "#ce1ec6", // Color de fondo de Facebook
                      "&:hover": {
                        bgcolor: "#f1f16c", // Color de fondo al pasar el mouse
                      },
                      color: rotation == 0 ? "#6878ef" : "white",
                      p: 1, // Relleno interno
                    }}
                  >
                    <FacebookIcon sx={{ fontSize: "2rem" }} />
                  </IconButton>
                </Link>
              </Stack>
            </Tooltip>
          </motion.div>
        </Grid>

        <Grid item xs={0.5} />
        <Grid item xs={5}>
          <motion.div
            ref={ref6}
            initial="hidden"
            animate={inView6 ? "visible" : "hidden"}
            variants={imageVariantsEntradaDerecha}
          >
            <ContenedorVideo src={"/videos/devocional_kingdom.mp4"} borde={3} />
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Ninos;
