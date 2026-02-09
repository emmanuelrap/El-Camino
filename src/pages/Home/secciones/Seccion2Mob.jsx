import React, { useState, useEffect, useRef } from "react";
import { Box, Typography, Button } from "@mui/material";

const Seccion2 = () => {
  const [imagenFondo, setImagenFondo] = useState("");
  const [hoveredItem, setHoveredItem] = useState(null);
  const textRef = useRef(null);

  // 🔹 Personalización LOCAL
  const personalizacion = {
    imagen2: "/images/home/GRUPOS_EN_CASA_REC.jpg",
    imagen3: "/images/home/eventos.png",
    imagen4: "/images/home/INVOLUCRATE_REC.jpg",
  };

  useEffect(() => {
    setImagenFondo(personalizacion.imagen2);
  }, []);

  const items = [
    {
      title: "GRUPOS",
      text: "Grupos pequeños de personas, aprendemos de la palabra y hacemos comunidad.",
      textButton: "Encontrar",
      image: personalizacion.imagen2,
      url: "#/se-parte/grupos-casa",
    },
    {
      title: "EVENTOS",
      text: "Seguro hay alguno de tu interés. ¡No te quedes fuera!",
      textButton: "Agenda",
      image: personalizacion.imagen3,
      url: "#/eventos",
    },
    {
      title: "INVOLÚCRATE",
      text: "Hay espacio para todos, brindamos grupos específicos para cada necesidad.",
      textButton: "Saber más",
      image: personalizacion.imagen4,
      url: "#/se-parte/ninos",
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        height: 250,
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        backgroundImage: `url(${imagenFondo})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image .25s ease-in-out",
        position: "relative",
        clipPath: "polygon(0 0, 100% 10%, 100% 100%, 0 100%)",
        mb: 5,
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor:
            hoveredItem !== null ? "rgba(0,0,0,0.2)" : "rgba(0,0,0,0.55)",
          transition: "background-color .3s ease",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {items.map((item, index) => (
        <Box
          key={index}
          onMouseEnter={() => {
            setHoveredItem(index);
            setImagenFondo(item.image);
          }}
          onMouseLeave={() => setHoveredItem(null)}
          sx={{
            position: "relative",
            zIndex: 2,
            borderLeft: index !== 0 ? "1px solid rgba(255,255,255,.4)" : "none",
            px: 2,
            cursor: "pointer",
          }}
        >
          <Typography
            sx={{
              position: "absolute",
              bottom: hoveredItem === index ? 70 : 15,
              fontSize: 12,
              fontWeight: "bold",
              color: "#fff",
              transition: "all .3s ease",
              textShadow: "2px 2px 4px rgba(0,0,0,.4)",
            }}
          >
            {item.title}
          </Typography>

          <Typography
            ref={hoveredItem === index ? textRef : null}
            sx={{
              position: "absolute",
              bottom: 45,
              fontSize: 10,
              color: "#fff",
              opacity: hoveredItem === index ? 1 : 0,
              transform:
                hoveredItem === index ? "translateY(0)" : "translateY(10px)",
              transition: "all .3s ease",
              textShadow: "2px 2px 4px rgba(0,0,0,.4)",
            }}
          >
            {item.text}
          </Typography>

          <Button
            variant="outlined"
            onClick={() => (window.location.href = item.url)}
            sx={{
              position: "absolute",
              bottom: 15,
              fontSize: 10,
              color: "#fff",
              borderColor: "#fff",
              opacity: hoveredItem === index ? 1 : 0,
              transition: "all .3s ease",
              "&:hover": {
                backgroundColor: "rgba(0,0,0,.7)",
                borderColor: "#fff",
              },
            }}
          >
            {item.textButton}
          </Button>
        </Box>
      ))}
    </Box>
  );
};

export default Seccion2;
