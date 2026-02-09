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
import { scrollToTop } from "../../utils/screen";

const JovenesMob = () => {
  const personalizacion = {
    imagen1: "/images/se-parte/jovenes/teens_web.png",
    imagen2: "/images/se-parte/jovenes/PW_GPS_.png",

    texto1:
      "GPS Teens\nUn lugar para crecer, conectar y caminar con propósito.",

    texto2: "Camino GPS\nJóvenes caminando juntos hacia su llamado.",
  };

  const [ref2, inView2] = useInView({ threshold: 0.8 });
  const [ref4, inView4] = useInView({ threshold: 0.8 });
  const [ref5, inView5] = useInView({ threshold: 0.3 });

  const textVariants2 = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const imageVariants = {
    hidden: { opacity: 1, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: [0.5, 1.2, 1],
      transition: { duration: 1.3, ease: "easeInOut" },
    },
  };

  useEffect(() => {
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
      {/* PORTADA */}
      <Box
        sx={{
          height: "55vh",
          px: 2,
          backgroundImage: `url(${portadaGps})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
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
            alt="Logo GPS"
            style={{
              width: "80%",
              maxWidth: "280px",
              height: "auto",
            }}
          />
        </motion.div>
      </Box>

      {/* SECCIÓN TEENS */}
      <Box
        sx={{
          width: "180%",
          height: { xs: "70vh", md: "100vh" },
          mt: 6,
          backgroundImage: `url(${personalizacion.imagen1})`,
          backgroundSize: { xs: "contain", md: "cover" },
          backgroundRepeat: "no-repeat",
          backgroundPosition: { xs: "center", md: "left" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 100%)",
        }}
      >
        <Grid container>
          <Grid item xs={12} sx={{ textAlign: "center" }}>
            <motion.div
              ref={ref2}
              initial="hidden"
              animate={inView2 ? "visible" : "hidden"}
              variants={textVariants2}
            >
              <Typography
                variant="h5"
                sx={{
                  whiteSpace: "pre-line",
                  fontSize: { xs: "1.1rem", md: "1.4rem" },
                  fontWeight: "bold",
                  color: "#222",
                  textShadow: "2px 2px 4px rgba(0,0,0,.3)",
                  fontFamily: "Abyssinica SI",
                }}
              >
                {personalizacion.texto1}
              </Typography>

              <IconButton
                href="https://www.facebook.com/share/Xj98FAEEQiRe1Jwc/?mibextid=LQQJ4d"
                target="_blank"
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                href="https://www.instagram.com/teensgps"
                target="_blank"
              >
                <InstagramIcon />
              </IconButton>
            </motion.div>
          </Grid>
        </Grid>
      </Box>

      {/* SECCIÓN CAMINO GPS */}
      <Box
        sx={{
          mt: { xs: -6, md: -9 },
          width: "110%",
          height: { xs: "60vh", md: "100vh" },
          backgroundImage: `url(${personalizacion.imagen2})`,
          backgroundSize: { xs: "contain", md: "cover" },
          backgroundRepeat: "no-repeat",
          backgroundPosition: { xs: "center", md: "right" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          clipPath: "polygon(0 20%, 100% 0%, 100% 100%, 0 100%)",
        }}
      >
        <Grid container>
          <Grid item xs={12} sx={{ textAlign: "center" }}>
            <motion.div
              ref={ref4}
              initial="hidden"
              animate={inView4 ? "visible" : "hidden"}
              variants={textVariants2}
            >
              <Typography
                variant="h5"
                sx={{
                  whiteSpace: "pre-line",
                  fontSize: { xs: "1.1rem", md: "1.4rem" },
                  fontWeight: "bold",
                  color: "#222",
                  textShadow: "2px 2px 4px rgba(0,0,0,.3)",
                  fontFamily: "Abyssinica SI",
                }}
              >
                {personalizacion.texto2}
              </Typography>

              <IconButton
                href="https://www.facebook.com/share/aqJV9FvbqyUpTnDb/?mibextid=LQQJ4d"
                target="_blank"
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                href="https://www.instagram.com/caminogps"
                target="_blank"
              >
                <InstagramIcon />
              </IconButton>
            </motion.div>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default JovenesMob;
