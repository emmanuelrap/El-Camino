import {
  Avatar,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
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
import usePersonalization from "../../hooks/usePersonalization";
import { useAppContext } from "../../context/AppProvider";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LockIcon from "@mui/icons-material/Lock";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { postDonation, postSessionStripeDonation } from "../../api/posts";
import { toast } from "react-toastify";
import { scrollToTop } from "../../utils/screen";

const DarMob = () => {
  const { handleLoadPage, setIsLoadingApp } = useAppContext();
  // const { personalizacion } = usePersonalization("DAR");
  const personalizacion = {
    // Hero
    imagen1: "/images/dar/dar.jpg",
    texto1: "Dona y Apoya",
    texto2: "Tu generosidad hace posible nuestra misión",

    // Formulario
    texto3: "Elige la cantidad que deseas donar",
    texto4:
      "Selecciona el monto o ingresa una cantidad personalizada para continuar.",

    // Cierre / agradecimiento
    texto5: "Gracias por tu apoyo.",
    texto6: "Cada aportación ayuda a transformar vidas.",
  };

  const [value, setValue] = useState(200);
  const [otro, setOtro] = useState("");
  const [tipoDonacion, setTipoDonacion] = useState("Donacion");
  const textFieldRef = useRef(null);
  const [ref1, inView1] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  const handleChangeDonation = (event) => {
    setTipoDonacion(event.target.value);
  };

  const textVariants1 = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  useEffect(() => {
    scrollToTop();
    //handleLoadPage();
  }, []);

  const handleChange = (event) => {
    const inputValue = event.target.value;
    const regex = /^[0-9]*$/;
    if (regex.test(inputValue)) {
      setValue(inputValue);
    }
  };

  const handleButtonClick = (amount) => {
    if (amount == "otra") {
      setValue("");
    } else {
      setValue(amount);
    }
  };

  const handleScroll = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });

    setTimeout(() => {
      if (textFieldRef.current) {
        textFieldRef.current.focus();
      }
    }, 500);
  };

  const handleContinuar = async () => {
    if (value < 10) {
      toast.info("La cantidad mínima de donación es de $10.00");
      return;
    }
    try {
      const values = {
        methodPurchase: "Tarjeta",
        isDonation: true,
        totalPrice: value,
        info_donacion: {
          cantidad: value,
          tipo: tipoDonacion,
          recurrente: false,
        },
      };
      const resp = await postDonation(values);
      if (resp.data.success) {
        const session = await postSessionStripeDonation({
          id: resp.data.data._id,
        });
        if (session.data.url) {
          window.open(session.data.url, "_blank");
          setIsLoadingApp(false);
        }
      } else {
        toast.error(
          "Hay un problema con el proceso de donación, intente más tarde",
        );
      }
    } catch (error) {
      console.error("Error al crear la donación:", error);
      toast.error("Error al crear la donación, intente más tarde");
    }
    setIsLoadingApp(false);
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
      <Box
        sx={{
          position: "relative",
          alignItems: "center",
          height: "35vh",
          px: { xs: 2, md: 5 },
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${personalizacion?.imagen1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            transform: "scaleX(-1)",
            zIndex: -1,
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.1)",
            zIndex: 1,
          }}
        ></Box>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={1}
          sx={{
            alignItems: "center",
            height: "100%",
            width: "100%",
            zIndex: 2,
          }}
        >
          <motion.div
            ref={ref1}
            initial="hidden"
            animate={inView1 ? "visible" : "hidden"}
            variants={textVariants1}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                color: "#FFF",
                mt: "23vh",
                ml: "-90px",
              }}
            >
              {/* <Typewriter words={[personalizacion?.texto1]} loop={Infinity} cursor cursorStyle='_' typeSpeed={100} deleteSpeed={50} delaySpeed={3000} /> */}
              {personalizacion?.texto1}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontSize: 18,
                textAlign: "justify",
                color: "#ddd",
                mt: 0,
                ml: "-90px",
              }}
            >
              {personalizacion?.texto2}
            </Typography>
          </motion.div>
        </Stack>
      </Box>

      {/* FORMULARIO e IMAGENES */}
      <Grid
        container
        sx={{ textAlign: "center", background: "#fafaf6", pb: 5, pt: 0 }}
      >
        <Grid item xs={12} sm={10} md={6} sx={{ mx: "auto", mt: 2, mx: 2 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5">{personalizacion?.texto3}</Typography>
            <Divider sx={{ my: 3 }} />
            <Stack spacing={2}>
              <Typography> {personalizacion?.texto4}</Typography>
              <TextField
                inputRef={textFieldRef}
                label="Cantidad a donar"
                fullWidth
                type="text"
                value={value}
                onChange={handleChange}
                sx={{
                  "& input": { fontSize: "2rem" },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">$</InputAdornment>
                  ),
                }}
              />
              <FormControl fullWidth>
                <InputLabel id="tipo-donacion-label">
                  Tipo de Donación
                </InputLabel>
                <Select
                  labelId="tipo-donacion-label"
                  id="tipo-donacion"
                  value={tipoDonacion}
                  onChange={handleChangeDonation}
                  label="Tipo de Donación"
                  sx={{ textAlign: "left" }}
                >
                  <MenuItem value="Diezmo">Diezmo</MenuItem>
                  <MenuItem value="Primicias">Primicias</MenuItem>
                  <MenuItem value="Ofrenda">Ofrenda</MenuItem>
                  <MenuItem value="Donacion">Donación</MenuItem>
                  <MenuItem value="Otros">Otros</MenuItem>
                </Select>
              </FormControl>
              {tipoDonacion === "Otros" && (
                <TextField
                  multiline
                  rows={3}
                  label="Quiero que mi donación sea para..."
                  fullWidth
                  value={otro}
                  onChange={(e) => setOtro(e.target.value)}
                />
              )}
            </Stack>

            <Grid container spacing={1.5} sx={{ mt: 3 }}>
              {[50, 200, 500, 1000, 2500, "otra"].map((amount) => (
                <Grid item xs={6} sm={4} key={amount}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ background: "#E2b753", fontSize: "1.1rem" }}
                    onClick={() => handleButtonClick(amount)}
                  >
                    {amount != "otra" && (
                      <AttachMoneyIcon sx={{ fontSize: "1.2rem" }} />
                    )}
                    {amount}
                  </Button>
                </Grid>
              ))}
            </Grid>

            <Button
              variant="contained"
              sx={{ py: 2, mt: 4, width: "100%" }}
              onClick={handleContinuar}
            >
              Continuar <ArrowForwardIosIcon sx={{ ml: 1 }} />
            </Button>
            <Divider sx={{ my: 3 }} />
            <Typography variant="body2" sx={{ color: "#888" }}>
              <LockIcon sx={{ fontSize: "1rem", mb: -0.3, mr: 0.5 }} />
              Donación segura
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* SECCION CUENTAS */}
      <Grid container>
        <Grid item xs={12} sx={{ py: { xs: 2, sm: 10, mx: 2 } }}>
          <Stack direction="column" sx={{ textAlign: "center" }}>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "1.5rem", sm: "2.5rem" },
                m: "auto",
                py: 1,
              }}
            >
              Transferencia bancaria desde México
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontSize: { xs: "1rem", sm: "1.2rem" }, m: "auto" }}
            >
              También puedes realizar tus donativos por medio de depósito
              bancario o transferencia.
            </Typography>
          </Stack>
        </Grid>

        <Grid
          item
          xs={12}
          sm={4}
          sx={{
            background: "#000",
            borderRight: { sm: 1 },
            borderColor: "#ccc",
          }}
        >
          <Stack direction="column" sx={{ textAlign: "center", py: 2 }}>
            <Typography variant="h4" sx={{ py: 3, color: "#EEE" }}>
              BENEFICIARIO
            </Typography>
            <Typography sx={{ color: "#EEE", fontSize: "1.2rem" }}>
              IGLESIA EL CAMINO
            </Typography>
            <Typography
              sx={{ color: "#bbb", maxWidth: "80%", mx: "auto", mt: 4 }}
            >
              Campaña del Ébano #1817
            </Typography>
            <Typography
              sx={{ color: "#bbb", maxWidth: "80%", mx: "auto", mt: 0 }}
            >
              +569 4687 1854
            </Typography>
            <Typography
              sx={{ color: "#bbb", maxWidth: "80%", mx: "auto", mt: 0 }}
            >
              ielcamino.oficial@gmail.com
            </Typography>
          </Stack>
        </Grid>

        <Grid
          item
          xs={12}
          sm={4}
          sx={{
            background: "#E2b753",
            borderRight: { sm: 1 },
            borderColor: "#ccc",
          }}
        >
          <Stack direction="column" sx={{ textAlign: "center", py: 2 }}>
            <Typography variant="h4" sx={{ py: 3 }}>
              CUENTA / CLABE
            </Typography>
            <Typography sx={{ fontWeight: "bold" }}>
              N° de Cuenta: 0123 4567 8901
            </Typography>
            <Typography sx={{ my: 1, fontWeight: "bold" }}>
              N° de Tarjeta: 4027 6657 4018 7696
            </Typography>
            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
              N° Clabe: 1271 8001 3044 876064
            </Typography>
            <Avatar
              src="/icons/banco-azteca.png"
              sx={{
                borderRadius: 0,
                width: { xs: 120, sm: 160 },
                height: { xs: 60, sm: 80 },
                m: "auto",
              }}
            />
          </Stack>
        </Grid>

        <Grid item xs={12} sm={4} sx={{ background: "#000", py: 2 }}>
          <Stack direction="column" sx={{ mx: 2 }}>
            <Typography
              variant="h4"
              sx={{ py: 3, textAlign: "center", color: "#EEE" }}
            >
              REALIZAR DONACIÓN
            </Typography>
            <Typography
              sx={{
                maxWidth: "80%",
                m: "auto",
                textAlign: "center",
                color: "#EEE",
              }}
            >
              Realiza tu donativo ahora mismo mediante el formulario anterior de
              una manera fácil y rápida.
            </Typography>
            <Button
              variant="contained"
              sx={{
                borderRadius: 10,
                width: { xs: 150, sm: 200 },
                m: "auto",
                my: 5,
                py: 1,
              }}
              onClick={handleScroll}
            >
              Donar ahora
            </Button>
          </Stack>
        </Grid>
      </Grid>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          background: "#fff",
          alignItems: "center",
          justifyContent: "center",
          height: "50vh",
        }}
      >
        <Typography
          variant="h2"
          sx={{
            maxWidth: 500,
            textAlign: "center",
            color: "#888",
            fontSize: { xs: "1.5rem", sm: "2rem" },
          }}
        >
          <strong>
            <span style={{ color: "#555" }}> {personalizacion?.texto5}</span>
          </strong>{" "}
          {personalizacion?.texto6}
        </Typography>
        <Avatar
          src="/images/gracias/gracias-mano.png"
          sx={{
            width: { xs: 150, sm: 200 },
            height: "auto",
            borderRadius: 0,
            ml: { xs: 0, sm: 5 },
            mt: { xs: 2, sm: 0 },
          }}
        />
      </Stack>
    </Box>
  );
};

export default DarMob;
