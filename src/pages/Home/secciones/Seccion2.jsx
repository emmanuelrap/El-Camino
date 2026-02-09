import React, { useState, useEffect, useRef } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";

const Seccion2 = () => {
  const [imagenFondo, setImagenFondo] = useState("");
  const [hoveredItem, setHoveredItem] = useState(null);
  const [textHeight, setTextHeight] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const textRef = useRef(null);

  const personalizacion = {
    imagen2: "/images/home/GRUPOS_EN_CASA_REC.jpg",
    imagen3: "/images/home/eventos.png",
    imagen4: "/images/home/INVOLUCRATE_REC.jpg",
    imagen5: "/images/home/CONTACTANOS.jpg",
  };

  const imageUrls = [
    personalizacion.imagen2,
    personalizacion.imagen3,
    personalizacion.imagen4,
    personalizacion.imagen5,
  ];

  useEffect(() => {
    setImagenFondo(personalizacion.imagen2);
    preLoadImages(imageUrls);
  }, []);

  useEffect(() => {
    if (hoveredItem !== null && textRef.current) {
      setTextHeight(textRef.current.offsetHeight);
    }
  }, [hoveredItem]);

  const preLoadImages = (urls) => {
    let loadedCount = 0;
    urls.forEach((url) => {
      const img = new Image();
      img.src = url;
      img.onload = img.onerror = () => {
        loadedCount++;
        if (loadedCount === urls.length) {
          setImagesLoaded(true);
        }
      };
    });
  };

  const handleMouseEnter = (index, image) => {
    setHoveredItem(index);
    setImagenFondo(image);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  const styles = {
    container: {
      backgroundImage: imagesLoaded ? `url(${imagenFondo})` : "none",
      backgroundSize: "100% 130%",
      backgroundPosition: "top center",
      width: "100%",
      height: "650px",
      position: "relative",
      clipPath: "polygon(0 0, 100% 10%, 100% 100%, 0 100%)",
      transition: "background-image 0.3s ease-out",
    },
    overlay: {
      position: "absolute",
      inset: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      zIndex: 1,
      pointerEvents: "none",
    },
    gridItem: {
      position: "relative",
      height: "100%",
      zIndex: 2,
      cursor: "pointer",
    },
    title: {
      fontWeight: "bold",
      color: "#fff",
      fontSize: "22px",
      position: "absolute",
      bottom: "10px",
      width: "80%",
      marginLeft: "12%",
      zIndex: 2,
      transition: "all 0.3s ease",
      textShadow: "2px 2px 4px rgba(0,0,0,.3)",
    },
    text: {
      width: "80%",
      marginLeft: "12%",
      color: "#fff",
      fontSize: "18px",
      position: "absolute",
      bottom: "10px",
      opacity: 0,
      transition: "all 0.3s ease",
      zIndex: 2,
    },
    button: {
      width: "75%",
      marginLeft: "12%",
      position: "absolute",
      bottom: "10px",
      opacity: 0,
      transition: "all 0.3s ease",
      zIndex: 2,
      border: "1px solid #fff",
      color: "#fff",
      fontWeight: "bold",
    },
  };

  const items = [
    {
      title: "GRUPOS EN CASA",
      text: "Grupos pequeños de personas, nos reunimos una vez a la semana, aprendemos de la palabra y hacemos comunidad.",
      textButton: "Encuentra tu grupo",
      image: personalizacion.imagen2,
      url: "#/se-parte/grupos-casa",
    },
    {
      title: "EVENTOS",
      text: "En nuestra agenda tenemos eventos para toda la familia.",
      textButton: "Agenda 2024",
      image: personalizacion.imagen3,
      url: "#/eventos",
    },
    {
      title: "SÉ PARTE",
      text: "Creemos que hay espacio para todos.",
      textButton: "Más información",
      image: personalizacion.imagen4,
      url: "#/se-parte/formacion",
    },
    {
      title: "CONTÁCTANOS",
      text: "Queremos estar cerca de ti.",
      textButton: "Acercarme más",
      image: personalizacion.imagen5,
      url: "#/ayuda",
    },
  ];

  return (
    <Box sx={styles.container}>
      <Box sx={styles.overlay} />

      <Grid container sx={{ height: "100%" }}>
        {items.map((item, index) => (
          <Grid
            item
            xs={3}
            key={index}
            sx={{
              ...styles.gridItem,
              borderLeft: index !== 0 ? "1px solid #ccc" : "none",
            }}
            onMouseEnter={() => handleMouseEnter(index, item.image)}
            onMouseLeave={handleMouseLeave}
          >
            <Typography
              sx={{
                ...styles.title,
                bottom:
                  hoveredItem === index
                    ? `calc(100px + ${textHeight}px)`
                    : "10px",
              }}
            >
              {item.title}
            </Typography>

            <Typography
              ref={hoveredItem === index ? textRef : null}
              sx={{
                ...styles.text,
                opacity: hoveredItem === index ? 1 : 0,
                transform:
                  hoveredItem === index ? "translateY(-70px)" : "translateY(0)",
              }}
            >
              {item.text}
            </Typography>

            <Button
              onClick={() => (window.location.href = item.url)}
              sx={{
                ...styles.button,
                opacity: hoveredItem === index ? 1 : 0,
                transform:
                  hoveredItem === index ? "translateY(-10px)" : "translateY(0)",
              }}
            >
              {item.textButton}
            </Button>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Seccion2;
