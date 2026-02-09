import {
  Box,
  Button,
  Divider,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Typewriter } from "react-simple-typewriter";
import { useAppContext } from "../../context/AppProvider";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LockIcon from "@mui/icons-material/Lock";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { toast } from "react-toastify";

const Dar = () => {
  const { handleLoadPage } = useAppContext();

  const personalizacion = {
    imagen1: "/images/dar/dar.jpg",
    texto1: "Dona y Apoya",
    texto2: "Tu generosidad hace posible nuestra misión",
    texto3: "Elige la cantidad que deseas donar",
  };

  const [value, setValue] = useState("200");
  const [otro, setOtro] = useState("");
  const [tipoDonacion, setTipoDonacion] = useState("Donacion");
  const textFieldRef = useRef(null);

  const [ref1, inView1] = useInView({ threshold: 0.2 });

  // useEffect(() => {
  //   handleLoadPage();
  // }, []);

  const handleChange = (event) => {
    const regex = /^[0-9]*$/;
    if (regex.test(event.target.value)) {
      setValue(event.target.value);
    }
  };

  const handleButtonClick = (amount) => {
    setValue(amount);
  };

  const handleScroll = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    setTimeout(() => textFieldRef.current?.focus(), 500);
  };

  const handleContinuar = () => {
    toast.info(
      "🙏 Por el momento no estamos aceptando donaciones en línea. Gracias por tu comprensión.",
      { autoClose: 5000 },
    );
  };

  return (
    /* 🔥 CLAVE: nuevo stacking context */
    <Box
      sx={{
        position: "relative",
        zIndex: 10,
        background: "#fff",
        overflow: "hidden",
      }}
    >
      {/* HERO */}
      <Box
        sx={{
          height: "120vh",
          position: "relative",
          px: { xs: 2, md: 5 },
          zIndex: 2,
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${personalizacion.imagen1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: "scaleX(-1)",
            zIndex: 0,
          },
          "&::after": {
            content: '""',
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.35)",
            zIndex: 1,
          },
        }}
      >
        <Stack
          sx={{
            height: "100%",
            justifyContent: "center",
            position: "relative",
            zIndex: 2,
          }}
        >
          <motion.div
            ref={ref1}
            initial="hidden"
            animate={inView1 ? "visible" : "hidden"}
          >
            <Typography variant="h1" sx={{ color: "#fff", fontWeight: "bold" }}>
              #
              <Typewriter
                words={[personalizacion.texto1]}
                loop
                cursor
                cursorStyle="_"
              />
            </Typography>

            <Typography sx={{ color: "#ccc", mt: 2 }}>
              {personalizacion.texto2}
            </Typography>
          </motion.div>
        </Stack>
      </Box>

      {/* FORMULARIO */}
      <Grid container sx={{ background: "#fafaf6", py: 8 }}>
        <Grid xs={6} sx={{ mx: "auto" }}>
          <Paper sx={{ p: 4 }}>
            <Typography variant="h5">{personalizacion.texto3}</Typography>

            <Divider sx={{ my: 3 }} />

            <TextField
              inputRef={textFieldRef}
              label="Cantidad a donar"
              fullWidth
              value={value}
              onChange={handleChange}
              sx={{ my: 3 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">MXN $</InputAdornment>
                ),
              }}
            />

            <FormControl fullWidth>
              <InputLabel>Tipo de Donación</InputLabel>
              <Select
                value={tipoDonacion}
                label="Tipo de Donación"
                onChange={(e) => setTipoDonacion(e.target.value)}
              >
                <MenuItem value="Diezmo">Diezmo</MenuItem>
                <MenuItem value="Ofrenda">Ofrenda</MenuItem>
                <MenuItem value="Donacion">Donación</MenuItem>
                <MenuItem value="Otros">Otros</MenuItem>
              </Select>
            </FormControl>

            {tipoDonacion === "Otros" && (
              <TextField
                label="Especificar"
                fullWidth
                multiline
                rows={3}
                sx={{ mt: 2 }}
                value={otro}
                onChange={(e) => setOtro(e.target.value)}
              />
            )}

            <Grid container sx={{ mt: 3 }}>
              {["50", "200", "500", "1000", "2500"].map((m) => (
                <Grid xs={4} key={m} sx={{ p: 0.5 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ background: "#E2b753" }}
                    onClick={() => handleButtonClick(m)}
                  >
                    <AttachMoneyIcon /> {m}
                  </Button>
                </Grid>
              ))}
            </Grid>

            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 4, py: 2 }}
              onClick={handleContinuar}
            >
              Continuar <ArrowForwardIosIcon sx={{ ml: 1 }} />
            </Button>

            <Typography variant="body2" sx={{ mt: 2, textAlign: "center" }}>
              <LockIcon sx={{ fontSize: 16 }} /> Donación segura
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* CTA */}
      <Stack sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h4">Gracias por tu generosidad 🙏</Typography>
        <Button sx={{ mt: 3 }} onClick={handleScroll}>
          Donar ahora
        </Button>
      </Stack>
    </Box>
  );
};

export default Dar;
