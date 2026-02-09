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
  Fade,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import usePersonalization from "../../hooks/usePersonalization";
import { postSendEmail } from "../../api/posts";
import { useAppContext } from "../../context/AppProvider";
import { scrollToTop } from "../../utils/screen";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import SliderImagesContainer from "../../components/containers/SliderImagesContainer";

const ContactoMob = () => {
  // const { personalizacion } = usePersonalization("CONTACTO");
  const { setIsLoadingApp, handleLoadPage } = useAppContext();
  const telefono = "3112483271";
  const correo = "emmanuelzzz123@gmail.com";
  const [ref1, inView1] = useInView({ triggerOnce: false, threshold: 0.3 });
  const [ref2, inView2] = useInView({ triggerOnce: false, threshold: 0.3 });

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

  useEffect(() => {
    //handleLoadPage();
    scrollToTop();
  }, []);

  return (
    <Box
      sx={{
        textShadow: "2px 2px 4px rgba(0, 0, 0, 0.1)",
        overflow: "hidden",
        position: "relative",
        background: "#fafaf6 ",
        zIndex: 1,
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 97%)",
      }}
    >
      <img
        src={personalizacion?.imagen1}
        alt="Foreground"
        style={{
          position: "absolute",
          width: "100%",
          height: "40vh",
          objectFit: "cover",
          zIndex: 2,
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 3,
          mt: { xs: "45vh", sm: "90vh", md: "120vh" },
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              textAlign: "center",
              color: "#333",
              fontWeight: "bold",
              fontSize: { xs: "1.8rem", sm: "2.4rem", md: "3rem" },
            }}
          >
            {personalizacion?.texto1}
          </Typography>
        </Box>

        {/* FORMULARIO E IMAGEN */}
        <Grid
          container
          sx={{ textAlign: "center", pt: 5, justifyContent: "center" }}
        >
          <Grid
            item
            xs={12}
            sm={6}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <SliderImagesContainer
              duration={2500}
              images={personalizacion?.galeria}
              height={200}
              width={300}
            />
          </Grid>

          {/* FORMULARIO */}
          <Grid item xs={12} sm={6} sx={{ mt: { xs: 4, sm: 0 } }}>
            <Paper sx={{ p: { xs: 2, sm: 3 }, mx: "auto", maxWidth: 500 }}>
              <Stack direction={"column"} justifyContent="center">
                <motion.div
                  ref={ref1}
                  initial="hidden"
                  animate={inView1 ? "visible" : "hidden"}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      textAlign: "center",
                      mb: 3,
                      mx: 3,
                      color: "#555",
                      fontSize: { sm: "1.8rem", md: "2rem" },
                    }}
                  >
                    {personalizacion?.texto2}
                  </Typography>
                </motion.div>

                <motion.div
                  ref={ref2}
                  initial="hidden"
                  animate={inView2 ? "visible" : "hidden"}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      textAlign: "center",
                      maxWidth: 500,
                      mx: 3,
                      mb: { xs: 5, sm: 6, md: 10 },
                      fontSize: { xs: "1rem", sm: "1.2rem" },
                    }}
                  >
                    {personalizacion?.texto3}
                  </Typography>
                </motion.div>

                <Stack
                  direction={"row"}
                  justifyContent="center"
                  spacing={4}
                  sx={{ mb: 4 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 15 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <IconButton
                      href={`https://wa.me/52${telefono}`}
                      target="_blank"
                      sx={{
                        bgcolor: "#25D366",
                        color: "white",
                        width: { xs: 60, sm: 70 },
                        height: { xs: 60, sm: 70 },
                        "&:hover": { bgcolor: "#128C7E" },
                      }}
                    >
                      <WhatsAppIcon sx={{ fontSize: { xs: 30, sm: 40 } }} />
                    </IconButton>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.2, rotate: -15 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <IconButton
                      href={`mailto:${correo}`}
                      sx={{
                        bgcolor: "#1DA1F2",
                        color: "white",
                        width: { xs: 60, sm: 70 },
                        height: { xs: 60, sm: 70 },
                        "&:hover": { bgcolor: "#0D95E8" },
                      }}
                    >
                      <EmailIcon sx={{ fontSize: { xs: 30, sm: 40 } }} />
                    </IconButton>
                  </motion.div>
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default ContactoMob;
