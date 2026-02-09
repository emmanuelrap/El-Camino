import {
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useAppContext } from "../../context/AppProvider";
import { scrollToTop } from "../../utils/screen";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";

const Contacto = () => {
  const { handleLoadPage } = useAppContext();

  // ✅ PERSONALIZACIÓN LOCAL (mock)
  const personalizacion = {
    imagen1: "/images/contactanos/primera_vez.png",
    texto1: "Contáctanos",
    texto2: "¿Cómo podemos ayudarte?",
    texto3:
      "Estamos aquí para escucharte. Escríbenos por cualquiera de nuestros medios y con gusto te responderemos.",
    texto4:
      "Gracias por confiar en nosotros. Valoramos mucho cada mensaje que recibimos.",
    galeria: [
      "/images/se-parte/biblia.png",
      "/images/contactanos/contactanos.jpg",
      "/images/contactanos/soporte.png",
    ],
  };

  const telefono = "3112483271";
  const correo = "contacto@ejemplo.com";

  const [ref1, inView1] = useInView({ threshold: 0.3 });
  const [ref2, inView2] = useInView({ threshold: 0.3 });

  const textVariants1 = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const textVariants2 = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.5 } },
  };

  useEffect(() => {
    // handleLoadPage();
    scrollToTop();
  }, []);

  return (
    <Box
      sx={{
        textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
        overflow: "hidden",
        position: "relative",
        background: "#fafaf6",
        zIndex: 1,
        pb: 15,
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 96%)",
      }}
    >
      {/* HERO IMAGE */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          height: "120vh",
          backgroundImage: `url(${personalizacion.imagen1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 1,
        }}
      />

      {/* CONTENIDO */}
      <Box sx={{ position: "relative", zIndex: 2, mt: "125vh" }}>
        <Typography
          variant="h4"
          sx={{ textAlign: "center", fontWeight: "bold", color: "#333" }}
        >
          {personalizacion.texto1}
        </Typography>

        <Grid container sx={{ textAlign: "center", pb: 8, pt: 5 }}>
          <Grid xs={1} />
          <Grid xs={5} sx={{ pt: 6, px: 5 }}>
            {personalizacion.galeria[0] && (
              <Avatar
                src={personalizacion.galeria[0]}
                sx={{ borderRadius: 5, width: 350, height: 250, mx: "auto" }}
              />
            )}
            {personalizacion.galeria[1] && (
              <Avatar
                src={personalizacion.galeria[1]}
                sx={{ borderRadius: 5, width: 250, height: 250, mt: -10 }}
              />
            )}
            {personalizacion.galeria[2] && (
              <Avatar
                src={personalizacion.galeria[2]}
                sx={{
                  borderRadius: 5,
                  width: 250,
                  height: 200,
                  mx: "auto",
                  mt: -10,
                }}
              />
            )}
          </Grid>

          <Grid xs={4.5} sx={{ mx: "auto", mt: 5 }}>
            <Paper sx={{ p: 4 }}>
              <Stack>
                <motion.div
                  ref={ref1}
                  initial="hidden"
                  animate={inView1 ? "visible" : "hidden"}
                  variants={textVariants1}
                >
                  <Typography
                    variant="h4"
                    sx={{ textAlign: "center", mb: 4, color: "#555" }}
                  >
                    {personalizacion.texto2}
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
                      textAlign: "center",
                      maxWidth: 500,
                      mx: "auto",
                      mb: 8,
                      fontSize: "1.2rem",
                    }}
                  >
                    {personalizacion.texto3}
                  </Typography>
                </motion.div>

                <Stack direction="row" justifyContent="center" spacing={4}>
                  <IconButton
                    href={`https://wa.me/52${telefono}`}
                    target="_blank"
                    sx={{
                      bgcolor: "#25D366",
                      color: "#fff",
                      width: 70,
                      height: 70,
                      "&:hover": { bgcolor: "#128C7E" },
                    }}
                  >
                    <WhatsAppIcon sx={{ fontSize: 40 }} />
                  </IconButton>

                  <IconButton
                    href={`mailto:${correo}`}
                    sx={{
                      bgcolor: "#1DA1F2",
                      color: "#fff",
                      width: 70,
                      height: 70,
                      "&:hover": { bgcolor: "#0D95E8" },
                    }}
                  >
                    <EmailIcon sx={{ fontSize: 40 }} />
                  </IconButton>
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {personalizacion.texto4 && (
          <Box sx={{ background: "#fff", textAlign: "center", py: 8 }}>
            <Typography variant="h5" sx={{ maxWidth: 700, mx: "auto" }}>
              {personalizacion.texto4}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Contacto;
