import React, { useEffect, useState } from "react";
import { Drawer, List, ListItem, ListItemText, Box, Typography, AppBar, Toolbar, IconButton, CssBaseline, Divider } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import PaidIcon from "@mui/icons-material/Paid";
import { useAppContext } from "../../context/AppProvider";
import Eventos from "./pages/Eventos/Eventos";
import Compras from "./pages/Compras/Compras";
import { useNavigate } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import LoginModal from "./LoginModal";
import { scrollToTop } from "../../utils/screen";
import FilterIcon from "@mui/icons-material/Filter";
import Personalizacion from "./pages/Personalizacion/Personalizacion";
import Usuarios from "./pages/Usuarios/Usuarios";

const drawerWidth = 200;

const AdminPanel = ({ setShowFooter }) => {
	const { windowWidth, showFloatingButtons, setShowFloatingButtons, setIsLoadingApp } = useAppContext();
	const navigate = useNavigate();
	const [selectedTab, setSelectedTab] = useState("eventos");
	const [isAuthenticated, setIsAuthenticated] = useState(false);

	const menuItems = [
		{ text: "Eventos", key: "eventos", icon: <DashboardIcon /> },
		{ text: "Compras", key: "compras", icon: <PaidIcon /> },
		{ text: "Usuarios", key: "usuarios", icon: <PeopleIcon /> },
		{ text: "Personalización", key: "personalizar", icon: <FilterIcon /> },
	];

	const renderContent = () => {
		switch (selectedTab) {
			case "eventos":
				return <Eventos />;
			case "usuarios":
				return <Usuarios />;
			case "personalizar":
				return <Personalizacion />;
			case "compras":
				return <Compras />;
			default:
				return <Typography variant='h6'>Select an option from the menu</Typography>;
		}
	};

	useEffect(() => {
		const token = localStorage.getItem("token");
		if (token) {
			try {
				const base64Url = token.split(".")[1];
				const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
				const jsonPayload = decodeURIComponent(
					window
						.atob(base64)
						.split("")
						.map(function (c) {
							return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
						})
						.join("")
				);
				const payload = JSON.parse(jsonPayload);
				const currentTime = Math.floor(Date.now() / 1000); // Tiempo actual en segundos

				if (payload.exp < currentTime) {
					console.log("Token ha expirado");
					setIsAuthenticated(false);
				} else {
					console.log("Token válido", payload);
					setIsAuthenticated(true);
				}
			} catch (error) {
				console.error("Error decoding token:", error);
				setIsAuthenticated(false);
			}
		} else {
			setIsAuthenticated(false);
		}
	}, []);

	useEffect(() => {
		setShowFooter(false);
		setShowFloatingButtons(false);
		scrollToTop();

		return () => {
			setShowFooter(true);
			setShowFloatingButtons(true);
		};
	}, []);

	const handleLoginSuccess = () => {
		setIsAuthenticated(true);
		setIsLoadingApp(false);
	};

	if (!isAuthenticated) {
		return <LoginModal open={!isAuthenticated} setIsLoadingApp={setIsLoadingApp} onLoginSuccess={handleLoginSuccess} />;
	}

	return (
		<Box sx={{ display: "flex" }}>
			<CssBaseline />
			<AppBar position='fixed' sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
				<Toolbar>
					<IconButton edge='start' color='inherit' aria-label='menu' sx={{ mr: 2 }}>
						<MenuIcon />
					</IconButton>
					<Typography variant='h6' noWrap sx={{ flexGrow: 1 }}>
						Panel de Administración
					</Typography>
					<IconButton edge='end' color='inherit' aria-label='home' onClick={() => navigate("/")}>
						<HomeIcon />
					</IconButton>
				</Toolbar>
			</AppBar>
			<Drawer
				variant='permanent'
				sx={{
					width: drawerWidth,
					flexShrink: 0,
					"& .MuiDrawer-paper": {
						width: drawerWidth,
						boxSizing: "border-box",
					},
				}}
			>
				<Toolbar />
				<Divider />
				<List>
					{menuItems.map((item) => (
						<ListItem sx={{ borderBottom: 1, borderColor: "#EEE" }} button key={item.key} onClick={() => setSelectedTab(item.key)}>
							<IconButton>{item.icon}</IconButton>
							<ListItemText primary={item.text} />
						</ListItem>
					))}
				</List>
			</Drawer>
			<Box
				component='main'
				sx={{
					flexGrow: 1,
					p: 1,
					overflow: "auto",
					boxSizing: "border-box",
				}}
			>
				<Toolbar />
				{renderContent()}
			</Box>
		</Box>
	);
};

export default AdminPanel;
