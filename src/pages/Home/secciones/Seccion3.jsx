import React, { useEffect } from "react";
import { Grid, Box, Typography, Paper } from "@mui/material";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Seccion3 = ({ isInDesktop }) => {
  const localPersonalizacion = {
    imagen6: "/images/home/HORARIOS.jpeg",
    horario: [
      {
        dia: "Domingo",
        descripcion: "Servicio Principal",
        hora: "10:30 AM",
      },
      {
        dia: "Lunes a Viernes",
        descripcion: "Misas Matutinas",
        hora: "9:00 AM",
      },
      {
        dia: "Sábado",
        descripcion: "Matrimonios",
        hora: "9:00 PM",
      },
    ],
  };

  const [ref1, inView1] = useInView({ threshold: 0.2 });
  const [ref2, inView2] = useInView({ threshold: 0.2 });
  const [ref3, inView3] = useInView({ threshold: 0.2 });
  const [ref4, inView4] = useInView({ threshold: 0.2 });

  const textVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const imageVariantsEntradaDerecha = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
  };

  const imageVariantsEntradaIzquierda = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1.5 } },
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        p: 2,
        maxWidth: "100%",
        m: "auto",
        pb: isInDesktop ? 10 : 2,
        pt: isInDesktop ? 10 : 2,
      }}
    >
      {isInDesktop ? (
        <Grid container justifyContent="center" alignItems="center">
          <Grid item xs={12} md={4}>
            <motion.div
              ref={ref1}
              initial="hidden"
              animate={inView1 ? "visible" : "hidden"}
              variants={textVariants}
            >
              <Box
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  background: "#fff",
                  border: 1,
                  borderColor: "#DDD",
                  borderRadius: 2,
                  py: 3,
                  mr: 6,
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  transition:
                    "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)",
                  },
                }}
              >
                <Typography
                  sx={{ mb: 2, fontWeight: "bold", textTransform: "uppercase" }}
                  variant="h4"
                  component="div"
                  gutterBottom
                >
                  Acompáñanos
                </Typography>
                {localPersonalizacion?.horario?.map((horario, index) => (
                  <Box key={index} sx={{ mb: 2 }}>
                    <Typography variant="h6" component="div">
                      {horario.dia}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {horario.descripcion}: {horario.hora}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </motion.div>
          </Grid>
          <Grid item xs={12} md={0.5}></Grid>
          <Grid item xs={12} md={6}>
            <motion.div
              ref={ref2}
              initial="hidden"
              animate={inView2 ? "visible" : "hidden"}
              variants={imageVariantsEntradaDerecha}
            >
              <Paper
                elevation={0}
                sx={{
                  textAlign: "center",

                  overflow: "hidden",
                  position: "relative",
                  cursor: "pointer",
                  transition: "transform 0.3s ease-in-out",
                  "&:hover": { transform: "scale(1.05)" },
                }}
              >
                <motion.img
                  src={localPersonalizacion?.imagen6}
                  alt="Retrato"
                  style={{
                    width: "100%",
                    borderRadius: "6px",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  }}
                />
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      ) : (
        <Grid container spacing={2} justifyContent="center" alignItems="center">
          <Grid item xs={12} md={4}>
            <motion.div
              ref={ref3}
              initial="hidden"
              animate={inView3 ? "visible" : "hidden"}
              variants={imageVariantsEntradaIzquierda}
            >
              <Box
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  background: "#fff",
                  border: 1,
                  borderColor: "#DDD",
                  borderRadius: 2,
                  py: 4,
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  transition:
                    "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)",
                  },
                  // Estilos para móviles
                  [(theme) => theme.breakpoints.down("sm")]: {
                    py: 3,
                  },
                }}
              >
                <Typography
                  sx={{ mb: 2, fontWeight: "bold", textTransform: "uppercase" }}
                  variant="h6"
                  component="div"
                  gutterBottom
                >
                  Acompáñanos
                </Typography>
                {localPersonalizacion?.horario?.map((horario, index) => (
                  <Box key={index} sx={{ mb: 1 }}>
                    <Typography variant="body1" component="div">
                      {horario.dia}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {horario.descripcion}: {horario.hora}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </motion.div>
          </Grid>

          {isInDesktop && (
            <Grid item xs={12} md={8}>
              <motion.div
                ref={ref4}
                initial="hidden"
                animate={inView4 ? "visible" : "hidden"}
                variants={imageVariantsEntradaDerecha}
              >
                <Paper
                  elevation={0}
                  sx={{
                    textAlign: "center",
                    overflow: "hidden",
                    position: "relative",
                    cursor: "pointer",
                    transition: "transform 0.3s ease-in-out",
                    "&:hover": { transform: "scale(1.05)" },
                    // Estilos para móviles
                    [(theme) => theme.breakpoints.down("sm")]: {
                      width: "100%",
                    },
                  }}
                >
                  <motion.img
                    src={localPersonalizacion?.imagen6}
                    alt="Retrato"
                    style={{
                      width: "100%",
                      borderRadius: "6px",
                      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                </Paper>
              </motion.div>
            </Grid>
          )}
        </Grid>
      )}
    </Box>
  );
};

export default Seccion3;
