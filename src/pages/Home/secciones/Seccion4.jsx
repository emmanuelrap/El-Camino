import React, { useState, useEffect } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import ChurchIcon from "@mui/icons-material/Church";
import { Link } from "react-router-dom";

// Lista de imágenes para precargar
const imagesToPreload = [
  "/images/home/sede_iztapalapa.jpg",
  "/images/home/sede_los_reyes.jpg",
];

// Función para precargar imágenes
const preloadImages = (images) => {
  return Promise.all(
    images.map(
      (image) =>
        new Promise((resolve) => {
          const img = new Image();
          img.src = image;
          img.onload = resolve;
          img.onerror = resolve;
        }),
    ),
  );
};

const Seccion4 = ({ personalizacion }) => {
  const [imagenFondo, setImagenFondo] = useState("");
  const [hoveredItem, setHoveredItem] = useState(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  useEffect(() => {
    const images = [
      "/images/home/sede_iztapalapa.jpg",
      "/images/home/sede_los_reyes.jpg",
    ].filter(Boolean); // Filtra las URLs de imágenes válidas

    preloadImages(imagesToPreload.concat(images)).then(() => {
      setImagesLoaded(true);
    });

    setImagenFondo("/images/home/sede_iztapalapa.jpg");
  }, [personalizacion]);

  const styles = {
    container: {
      backgroundImage: imagesLoaded
        ? `url(${imagenFondo})`
        : `url(placeholder-image-url)`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      width: "100%",
      height: "600px",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "10px",
      padding: "10px",
      transition: "background-image 0.3s ease-out",
      clipPath: "polygon(0 10%, 100% 0, 100% 100%, 0 100%)",
      position: "relative",
      paddingBottom: "10px",
    },
    overlayImage: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      zIndex: 1,
      pointerEvents: "none",
    },
    text: {
      fontWeight: "bold",
      color: "white",
      fontSize: "24px",
      position: "absolute",
      bottom: "10px",
      width: "100%",
      textAlign: "center",
      transition: "all 0.3s ease",
      zIndex: 2,
    },
    newText: {
      color: "white",
      fontSize: "18px",
      position: "absolute",
      bottom: "-10px",
      width: "100%",
      textAlign: "center",
      opacity: 0,
      transition: "all 0.3s ease",
      zIndex: 2,
    },
    button: {
      position: "absolute",
      bottom: "0px",
      opacity: 0,
      transition: "all 0.3s ease",
      zIndex: 2,
      border: "1px solid #fff",
      borderRadius: 3,
      fontWeight: "bold",
      color: "#fff",
      width: "200px",
      "&:hover": {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
      },
    },
  };

  const handleMouseEnter = (index, image) => {
    setHoveredItem(index);
    setImagenFondo(image);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  return (
    <div style={styles.container}>
      <Box sx={styles.overlayImage} />
      {[
        {
          text: "IZTAPALAPA, CDMX",
          image: "/images/home/sede_iztapalapa.jpg",
          direccion:
            "Campaña del Ébano 1817, U.H. Vicente Guerrero, Iztapalapa, 09200 Ciudad de México, CDMX",
          ubicacion:
            "https://maps.google.com/?q=Campaña+del+Ébano+1817,+U.H.+Vicente+Guerrero,+Iztapalapa,+09200+Ciudad+de+México,+CDMX",
        },
        {
          text: "LOS REYES, ESTADO DE MÉXICO",
          image: "/images/home/sede_los_reyes.jpg",
          direccion:
            "Avenida Puebla 32, Cp 56400 Los Reyes Acaquilpan, Estado de México, Mexico, 56400",
          ubicacion:
            "https://maps.google.com/?q=Avenida+Puebla+32,+Cp+56400+Los+Reyes+Acaquilpan,+Estado+de+México,+Mexico,+56400",
        },
      ].map((item, index) => (
        <Grid
          item
          xs={6}
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            borderLeft: index == 0 ? 0 : 1,
            borderColor: "#CCC",
            height: "100%",
          }}
          key={index}
          onMouseEnter={() => handleMouseEnter(index, item.image)}
          onMouseLeave={handleMouseLeave}
        >
          <Typography
            sx={{
              ...styles.text,
              transform:
                hoveredItem === index ? "translateY(-100px)" : "translateY(0)",
            }}
          >
            <ChurchIcon sx={{ height: 40, width: 40 }} />
          </Typography>
          <Typography
            sx={{
              ...styles.newText,
              opacity: hoveredItem === index ? 1 : 0,
              transform:
                hoveredItem === index ? "translateY(-70px)" : "translateY(0)",
              maxWidth: "80%",
            }}
          >
            {item.direccion}
          </Typography>
          <Link
            to={item.ubicacion}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textDecoration: "none",
            }}
          >
            <Button
              variant="outlined"
              color="primary"
              sx={{
                ...styles.button,
                opacity: hoveredItem === index ? 1 : 0,
                transform:
                  hoveredItem === index ? "translateY(0px)" : "translateY(0)",
              }}
            >
              Ver en el Mapa
            </Button>
          </Link>
        </Grid>
      ))}
    </div>
  );
};

export default Seccion4;
