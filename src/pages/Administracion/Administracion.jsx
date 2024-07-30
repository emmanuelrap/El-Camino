import React, { useEffect, useState } from "react";
import { Drawer, List, ListItem, ListItemText, Box, Typography, AppBar, Toolbar, IconButton, CssBaseline, Divider } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import { useAppContext } from "../../context/AppProvider";
import PaidIcon from "@mui/icons-material/Paid";
import { PlaylistAddCircleOutlined } from "@mui/icons-material";
import Eventos from "./pages/Eventos/Eventos";
import Compras from "./pages/Compras/Compras";
import { useNavigate } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import LoginModal from "./LoginModal"; // Importa el componente LoginModal
import { scrollToTop } from "../../utils/screen";
import FilterIcon from "@mui/icons-material/Filter";
import Personalizacion from "./pages/Personalizacion/Personalizacion";
import Usuarios from "./pages/Usuarios/Usuarios";

const drawerWidth = 200;

const AdminPanel = ({ setShowFooter }) => {
	const { windowWidth, showFloatingButtons, setShowFloatingButtons } = useAppContext();
	const navigate = useNavigate();
	const [selectedTab, setSelectedTab] = useState("eventos");
	const [isAuthenticated, setIsAuthenticated] = useState(true); // Estado para controlar la autenticación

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
	};

	if (!isAuthenticated) {
		return <LoginModal open={!isAuthenticated} onLoginSuccess={handleLoginSuccess} />;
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
