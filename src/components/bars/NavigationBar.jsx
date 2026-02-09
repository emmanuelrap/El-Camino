import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import { Link, useNavigate } from "react-router-dom";
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Popover,
  Stack,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppProvider";
import { cerrarSesionUsuario } from "../../api/FirebaseService";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { scrollToTop } from "../../utils/screen";
import SearchBar from "../atoms/SearchBar";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

const PAGES_CLIENTE = [
  { title: "Inicio", url: "/" },
  // { title: "Eventos", url: "/eventos" },
  {
    title: "Sé parte",
    subpages: [
      { title: "Formación", url: "/se-parte/formacion" },
      { title: "Niños", url: "/se-parte/ninos" },

      { title: "Jóvenes ", url: "/se-parte/jovenes" },
      // { title: "Grupos en casa", url: "/se-parte/grupos-casa" },

      // { title: "Mujeres", url: "/se-parte/mujeres" },
      // { title: "Hombres", url: "/se-parte/hombres" },
      // { title: "Matrimonios", url: "/se-parte/matrimonios" },
    ],
  },
  { title: "Mensajes", url: "/mensajes" },
  { title: "Dar", url: "/dar" },
  { title: "Nosotros", url: "/nosotros" },
  { title: "Ayuda", url: "/ayuda" },
];

function NavigationBar({ setShowNavigationBar, setShowModalRegistro }) {
  const {
    flagTransparent,
    sessionDataStorage,
    windowWidth,
    searchText,
    isInDesktop,
  } = useAppContext();
  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [pages, setPages] = useState(PAGES_CLIENTE);
  const backgroundColor = scrollY === 0 ? "rgba(0, 0, 0, 0)" : "#333"; // Cambia el color dependiendo de la posición del scroll
  const [isNavBarVisible, setIsNavBarVisible] = useState(true);
  const [openMinisterios, setOpenMinisterios] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  useEffect(() => {
    setPages(PAGES_CLIENTE);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollY]);

  const handleClickPage = (url) => {
    console.log("url", url);
    if (url == "/mensajes") {
      window.location.href =
        "https://www.youtube.com/@iglesiaelcamino4167/streams";
    } else {
      scrollToTop();
      handleCloseNavMenu();
      navigate(url);
    }
  };

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleScroll = () => {
    const currentScrollY = window.scrollY;
    setIsNavBarVisible(currentScrollY <= 0 || currentScrollY < scrollY);
    setScrollY(currentScrollY);
  };

  const handleOpenMinisteriosMenu = (event) => {
    setOpenMinisterios((prev) => !prev);
  };

  const handleCloseMinisteriosMenu = () => {
    console.log("SE CERRO");
    setOpenMinisterios(false);
  };
  return (
    <AppBar
      position="fixed"
      sx={{
        boxShadow: "none",
        backgroundColor: "rgba(255, 255, 255, 0)",
        transform: scrollY === 0 ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.5s ease-in-out",
      }}
    >
      <Container sx={{ position: "relative" }}>
        <Toolbar
          disableGutters
          sx={{ alignItems: "flex-start", justifyContent: "space-between" }}
        >
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "flex", md: "none" },
              position: "relative",
            }}
          >
            {/* TAMAÑO Avatar alineado a la izquierda */}
            {windowWidth <= 768 && (
              <Avatar
                src={"/icons/logologo.png"}
                onClick={() => handleClickPage("/")}
                style={{ cursor: "pointer" }}
                sx={{
                  width: 65,
                  height: 28,
                  position: "absolute",
                  top: 20,
                  left: 10,
                  borderRadius: 0,
                  zIndex: 2,
                }}
              />
            )}

            {/* TAMAÑO Menú alineado a la derecha */}
            <IconButton
              size="large"
              aria-label="menu"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
              sx={{
                position: "absolute",
                top: 5,
                right: 0,
                zIndex: 1,
              }}
            >
              <MenuIcon sx={{ color: "white", width: 35, height: 35 }} />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ mt: "0px" }}
            >
              {PAGES_CLIENTE.map((page) =>
                page.subpages ? (
                  <Box key={page.title} sx={{ position: "relative" }}>
                    <MenuItem onClick={handleOpenMinisteriosMenu}>
                      <Typography textAlign="center" sx={{ color: "#000" }}>
                        {page.title}
                      </Typography>
                      <ArrowDropDownIcon sx={{ ml: 0.5 }} />
                    </MenuItem>
                    {openMinisterios && (
                      <Box sx={{ background: "rgba(0, 0, 0, 0.15)" }}>
                        {page.subpages.map((subpage) => (
                          <MenuItem
                            sx={{ my: -0.5 }}
                            key={subpage.title}
                            onClick={() => handleClickPage(subpage.url)}
                          >
                            <Typography
                              sx={{ ml: 2, color: "#000" }}
                              textAlign="center"
                            >
                              {subpage.title}
                            </Typography>
                          </MenuItem>
                        ))}
                      </Box>
                    )}
                  </Box>
                ) : (
                  <MenuItem
                    sx={{ my: -0.5 }}
                    key={page.title}
                    onClick={() => handleClickPage(page.url)}
                  >
                    <Typography textAlign="center" sx={{ color: "#000" }}>
                      {page.title}
                    </Typography>
                  </MenuItem>
                ),
              )}
            </Menu>
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              m: "auto",
              alignItems: "flex-start",
              justifyContent: "center",
              width: "100%",
              ml: -2,
            }}
          >
            {windowWidth >= 768 && (
              <Avatar
                src={"/icons/logologo.png"}
                onClick={() => handleClickPage("/")}
                style={{ cursor: "pointer" }}
                sx={{
                  width: 80,
                  height: 35,
                  mt: 2,

                  ml: -10,
                  mr: 10,
                  borderRadius: 0,
                  zIndex: 2, // Asegura que el logo esté encima de otros elementos si es necesario
                }}
              />
            )}
            {pages.map((page) =>
              page.subpages ? (
                <Box key={page.title} sx={{ position: "relative" }}>
                  <Box
                    onMouseEnter={handleOpenMinisteriosMenu}
                    onMouseLeave={handleCloseMinisteriosMenu}
                  >
                    <Button
                      onClick={() => handleClickPage(page.url)}
                      sx={{
                        my: 2,
                        ml: 2,
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        transition: "transform 0.2s ease-in-out",
                        "&:hover": { transform: "scale(1.2)" },
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "1.1rem",
                          textTransform: "uppercase",
                          color: "#fff",

                          //fontWeight: "bold",
                        }}
                      >
                        {page.title}
                      </Typography>
                      <ArrowDropDownIcon
                        sx={{
                          fontSize: 25,
                          marginLeft: 0,
                        }}
                      />
                    </Button>
                    {page.subpages && openMinisterios && (
                      <List
                        sx={{
                          background: "rgba(0, 0, 0, 0.5)",
                          mt: -2,
                          borderRadius: 1,
                        }}
                      >
                        {page.subpages.map((subpage) => (
                          <ListItem
                            onClick={() => handleClickPage(subpage.url)}
                            button
                            key={subpage.title}
                            sx={{
                              mx: 1,

                              display: "flex",
                              alignItems: "center",
                              transition: "transform 0.2s ease-in-out",
                              width: 125,
                              borderRadius: 1,
                              "&:hover": {
                                background: "rgba(226, 183, 83, 0.9)",
                              },
                            }}
                          >
                            <Typography sx={{ color: "#fff", py: 0.2 }}>
                              {subpage.title}
                            </Typography>
                          </ListItem>
                        ))}
                      </List>
                    )}
                  </Box>
                </Box>
              ) : (
                <Box key={page.title}>
                  <Button
                    onClick={() => handleClickPage(page.url)}
                    sx={{
                      my: 2,
                      ml: 1.5,

                      color: "white",
                      display: "block",
                      transition: "transform 0.2s ease-in-out",
                      "&:hover": { transform: "scale(1.2)" },
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "1.1rem",
                        textTransform: "uppercase",
                        color: "#fff",
                        //fontWeight: "bold",
                      }}
                    >
                      {page.title}
                    </Typography>
                  </Button>
                </Box>
              ),
            )}
          </Box>

          {/* <SearchBar windowWidth={windowWidth} /> */}
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default NavigationBar;
