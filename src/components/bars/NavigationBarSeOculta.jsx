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
import { Divider, Stack } from "@mui/material";
import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppProvider";
import { cerrarSesionUsuario } from "../../api/FirebaseService";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { scrollToTop } from "../../utils/screen";
import SearchBar from "../atoms/SearchBar";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

const PAGES_CLIENTE = [
	{ title: "Inicio", url: "/" },
	{ title: "Nosotros", url: "/nosotros" },
	{
		title: "Ministerios",
		subpages: [
			{ title: "Niños", url: "/ministerios/ninos" },
			{ title: "Adolescentes", url: "/ministerios/adolescentes" },
			{ title: "Jóvenes +15", url: "/ministerios/jovenes" },
			{ title: "Grupos en casa", url: "/ministerios/grupos-casa" },
			{ title: "Matrimonios", url: "/ministerios/matromonios" },
			{ title: "Mujeres", url: "/ministerios/mujeres" },
		],
	},
	{ title: "Eventos", url: "/eventos" },
	{ title: "Mensajes", url: "/mensajes" },
	{ title: "Dar", url: "/dar" },
	{ title: "Contacto", url: "/contacto" },
];

function NavigationBar({ setShowNavigationBar, setShowModalRegistro }) {
	const { flagTransparent, sessionDataStorage, windowWidth, searchText } = useAppContext();
	const navigate = useNavigate();
	const [anchorElNav, setAnchorElNav] = useState(null);
	const [anchorElUser, setAnchorElUser] = useState(null);
	const [scrollY, setScrollY] = useState(0);
	const [pages, setPages] = useState(PAGES_CLIENTE);
	const backgroundColor = scrollY === 0 ? "rgba(0, 0, 0, 0)" : "#333";
	const [isNavBarVisible, setIsNavBarVisible] = useState(true);
	const [anchorElMinisterios, setAnchorElMinisterios] = useState(null);

	useEffect(() => {
		setPages(PAGES_CLIENTE);
	}, []);

	useEffect(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY;
			setIsNavBarVisible(currentScrollY <= scrollY);
			setScrollY(currentScrollY);
		};
		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, [scrollY]);

	const handleClickPage = (url) => {
		scrollToTop();
		handleCloseNavMenu();
		navigate(url);
	};

	const handleOpenNavMenu = (event) => {
		setAnchorElNav(event.currentTarget);
	};

	const handleCloseNavMenu = () => {
		setAnchorElNav(null);
	};

	const handleOpenMinisteriosMenu = (event) => {
		setAnchorElMinisterios(event.currentTarget);
	};

	const handleCloseMinisteriosMenu = () => {
		setAnchorElMinisterios(null);
	};

	return (
		<AppBar
			position='fixed'
			sx={{
				transform: isNavBarVisible ? "translateY(0)" : "translateY(-100%)",
				transition: "transform 0.5s ease-in-out",
				boxShadow: scrollY === 0 ? "none" : "0 4px 20px rgba(0, 0, 0, 0.5)",
				backgroundColor: scrollY === 0 && flagTransparent ? "rgba(255, 255, 255, 0)" : "#81b0e0",
				backdropFilter: "blur(0px)",
				padding: "5px 10px",
			}}
		>
			<Container>
				<Toolbar disableGutters>
					{windowWidth >= 768 && (
						<Avatar src={"/icons/icono2.png"} onClick={() => handleClickPage("/")} style={{ cursor: "pointer" }} sx={{ width: 100, height: 50, m: "auto", my: -1, mr: 2, borderRadius: 0 }} />
					)}

					<Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
						<IconButton size='large' aria-label='account of current user' aria-controls='menu-appbar' aria-haspopup='true' onClick={handleOpenNavMenu} color='inherit' sx={{ ml: -2 }}>
							<MenuIcon sx={{ color: "white", width: 30, height: 30 }} />
						</IconButton>

						{windowWidth <= 768 && <Avatar src={"/icons/logo1.png"} onClick={() => handleClickPage("/")} style={{ cursor: "pointer" }} sx={{ width: 60, height: 60, m: "auto", mr: 1 }} />}

						<Menu
							id='menu-appbar'
							anchorEl={anchorElNav}
							anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
							keepMounted
							transformOrigin={{ vertical: "top", horizontal: "left" }}
							open={Boolean(anchorElNav)}
							onClose={handleCloseNavMenu}
							sx={{ display: { xs: "block", md: "none" } }}
						>
							{pages.map((page) => (
								<MenuItem key={page.title} onClick={() => handleClickPage(page.url)}>
									<Typography
										textAlign='center'
										sx={{
											cursor: "pointer",
											"&:hover": { color: scrollY === 0 ? "#f5c632" : "#000" },
										}}
									>
										{page.title}
									</Typography>
								</MenuItem>
							))}
						</Menu>
					</Box>
					<Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, ml: { sx: 0, sm: 2 } }}>
						{pages.map((page) =>
							page.subpages ? (
								<Box key={page.title} onMouseEnter={handleOpenMinisteriosMenu} onMouseLeave={handleCloseMinisteriosMenu} sx={{ position: "relative" }}>
									<Button
										sx={{
											my: 2,
											ml: 1.5,
											color: "white",
											display: "flex",
											alignItems: "center",
											"&:hover": { color: scrollY === 0 ? "#f5c632" : "#000" },
										}}
									>
										<Typography
											sx={{
												fontSize: "1rem",
												fontFamily: "montserrat",
												textTransform: "uppercase",
											}}
										>
											{page.title}
										</Typography>
										{page.subpages && (
											<ArrowDropDownIcon
												sx={{
													fontSize: 25,
													marginLeft: 0,
												}}
											/>
										)}
										<Menu
											sx={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
											anchorEl={anchorElMinisterios}
											open={Boolean(anchorElMinisterios)}
											onClose={handleCloseMinisteriosMenu}
											anchorOrigin={{
												vertical: "bottom",
												horizontal: "left",
											}}
											transformOrigin={{
												vertical: "top",
												horizontal: "left",
											}}
											PaperProps={{
												sx: {
													width: "auto",
													maxWidth: 200,
												},
											}}
										>
											{page.subpages.map((subpage) => (
												<MenuItem key={subpage.title} onClick={() => handleClickPage(subpage.url)}>
													<Typography sx={{ fontSize: 18 }}>{subpage.title}</Typography>
												</MenuItem>
											))}
										</Menu>
									</Button>
								</Box>
							) : (
								<Button
									key={page.title}
									onClick={() => handleClickPage(page.url)}
									sx={{
										my: 2,
										ml: 1.5,
										color: "white",
										display: "block",
										"&:hover": { color: scrollY === 0 ? "#f5c632" : "#000" },
									}}
								>
									<Typography
										sx={{
											fontSize: "1rem",
											fontFamily: "montserrat",
											textTransform: "uppercase",
										}}
									>
										{page.title}
									</Typography>
								</Button>
							)
						)}
					</Box>
					<SearchBar windowWidth={windowWidth} />
				</Toolbar>
			</Container>
		</AppBar>
	);
}

export default NavigationBar;
