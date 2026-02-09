import {
  Box,
  Grid,
  IconButton,
  Link,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import portadaGps from "/images/se-parte/jovenes/portada_gps.png";

import logoGps from "/images/se-parte/jovenes/logo_gps.png";
import usePersonalization from "../../hooks/usePersonalization";
import { scrollToTop } from "../../utils/screen";
import { useAppContext } from "../../context/AppProvider";

const Jovenes = () => {
  //   const { handleLoadPage } = useAppContext();

  const personalizacion = {
    imagen1: "/images/se-parte/jovenes/teens_web.png",
    imagen2: "/images/se-parte/jovenes/PW_GPS_.png",

    texto1:
      "GPS Teens\nUn lugar para crecer, conectar y caminar con propósito.",
    texto2: "Camino GPS\nJóvenes caminando juntos hacia su llamado.",
  };

  const [ref1, inView1] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });
  const [ref2, inView2] = useInView({
    triggerOnce: false,
    threshold: 0.8,
  });
  const [ref3, inView3] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });
  const [ref4, inView4] = useInView({
    triggerOnce: false,
    threshold: 0.8,
  });
  const [ref5, inView5] = useInView({
    triggerOnce: false,
    threshold: 0.3,
  });

  const textVariants2 = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const imageVariants = {
    hidden: { opacity: 1, scale: 0.5, rotate: 0 },
    visible: {
      opacity: 1,
      scale: [0.5, 1.3, 1],
      rotate: [0, 15, -15, 0],
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  useEffect(() => {
    // handleLoadPage();
    scrollToTop();
  }, []);

  return (
    <Box
      sx={{
        overflow: "hidden",
        position: "relative",
        background: "#000",
        zIndex: 1,
      }}
    >
      <Box
        sx={{
          position: "relative",
          height: "100vh",
          width: "auto",
          px: { xs: 2, md: 5 },
          backgroundImage: `url(${portadaGps})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          overflow: "hidden",
          // clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 85%)",
        }}
      >
        <motion.div
          ref={ref5}
          initial="hidden"
          animate={inView5 ? "visible" : "hidden"}
          variants={imageVariants}
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={logoGps}
            alt="Logo"
            style={{
              width: "40%",
              height: "41vh",
              marginTop: "-32px",
              marginLeft: "-5px",
            }}
          />
        </motion.div>
      </Box>
      <Box
        position="absolute"
        top="0"
        left="0"
        width="100%"
        height="10%"
        sx={{
          background:
            "linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0))",
          zIndex: 1,
        }}
      />
      <Box>
        <Box
          sx={{
            width: "100%",
            height: "100vh",
            mt: 6,
            backgroundImage: `url(${personalizacion?.imagen1})`,
            backgroundColor: "#346524",
            backgroundSize: "cover",
            backgroundPosition: "left",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 100%)",

            zIndex: 999,
          }}
        >
          <Grid container>
            <Grid item xs={7}></Grid>
            <Grid item xs={4} sx={{ textAlign: "center", mb: 0 }}>
              <motion.div
                ref={ref2}
                initial="hidden"
                animate={inView2 ? "visible" : "hidden"}
                variants={textVariants2}
              >
                <Typography
                  variant="h5"
                  sx={{
                    color: "#222",
                    fontWeight: "bold",
                    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
                    textAlign: "center",
                    fontFamily: "Abyssinica SI",
                  }}
                >
                  {personalizacion?.texto1}
                </Typography>
                <Tooltip title="Visitar página de Facebook">
                  <Link
                    href="https://www.facebook.com/share/Xj98FAEEQiRe1Jwc/?mibextid=LQQJ4d"
                    target="_blank"
                    rel="noopener noreferrer" // Asegura la seguridad y evita problemas de referencia
                    underline="none" // Opcional: quita el subrayado del link
                  >
                    <IconButton sx={{ mt: 2 }}>
                      <FacebookIcon sx={{ fontSize: "2rem", mx: "auto" }} />
                    </IconButton>
                  </Link>
                </Tooltip>
                <Tooltip title="Visitar página de Instagram">
                  <Link
                    href="https://www.instagram.com/teensgps?igsh=bHk5cHdpdnpjM3E="
                    target="_blank"
                    rel="noopener noreferrer" // Asegura la seguridad y evita problemas de referencia
                    underline="none" // Opcional: quita el subrayado del link
                  >
                    <IconButton sx={{ mt: 2 }}>
                      <InstagramIcon sx={{ fontSize: "2rem", mx: "auto" }} />
                    </IconButton>
                  </Link>
                </Tooltip>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
        <Box
          sx={{
            mt: -9,

            width: "100%",
            height: "100vh",
            backgroundColor: "#555",
            backgroundImage: `url(${personalizacion?.imagen2})`,
            backgroundSize: "cover",
            backgroundPosition: "right",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            clipPath: "polygon(0 20%, 100% 0%, 100% 100%, 0 100%)",
          }}
        >
          <Grid container>
            <Grid item xs={1}></Grid>
            <Grid item xs={4} sx={{ textAlign: "center", mb: -10 }}>
              <motion.div
                ref={ref4}
                initial="hidden"
                animate={inView4 ? "visible" : "hidden"}
                variants={textVariants2}
              >
                <Typography
                  variant="h5"
                  sx={{
                    mt: 3,
                    color: "#222",
                    fontWeight: "bold",
                    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
                    textAlign: "center",
                    fontFamily: "Abyssinica SI",
                  }}
                >
                  {personalizacion?.texto2}
                </Typography>
                <Tooltip title="Visitar página de Facebook">
                  <Link
                    href="https://www.facebook.com/share/aqJV9FvbqyUpTnDb/?mibextid=LQQJ4d"
                    target="_blank"
                    rel="noopener noreferrer" // Asegura la seguridad y evita problemas de referencia
                    underline="none" // Opcional: quita el subrayado del link
                  >
                    <IconButton sx={{ mt: 2 }}>
                      <FacebookIcon sx={{ fontSize: "2rem", mx: "auto" }} />
                    </IconButton>
                  </Link>
                </Tooltip>
                <Tooltip title="Visitar página de Instagram">
                  <Link
                    href="https://www.instagram.com/caminogps?igsh=ZHF5bG9kYmx6OGpq"
                    target="_blank"
                    rel="noopener noreferrer" // Asegura la seguridad y evita problemas de referencia
                    underline="none" // Opcional: quita el subrayado del link
                  >
                    <IconButton sx={{ mt: 2 }}>
                      <InstagramIcon sx={{ fontSize: "2rem", mx: "auto" }} />
                    </IconButton>
                  </Link>
                </Tooltip>
              </motion.div>{" "}
            </Grid>
          </Grid>
        </Box>
        <br />
        <br />
      </Box>
    </Box>
  );
};

export default Jovenes;
