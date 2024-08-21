import React, { useState } from "react";
import { AppBar, Tabs, Tab, Box } from "@mui/material";
import Inicio from "./Tabs/Inicio";
import Eventos from "./Tabs/Eventos";
import Ninos from "./Tabs/Ninos";
import Jovenes from "./Tabs/Jovenes";
import Grupos from "./Tabs/Grupos";
import Matrimonios from "./Tabs/Matrimonios";
import Mujeres from "./Tabs/Mujeres";
import Hombres from "./Tabs/Hombres";
import Formacion from "./Tabs/Formacion";
import Dar from "./Tabs/Dar";
import Nosotros from "./Tabs/Nosotros";
import Contacto from "./Tabs/Contacto";

const TabPanel = (props) => {
	const { children, value, index, ...other } = props;

	return (
		<div role='tabpanel' hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
			{value === index && <Box sx={{ p: 2, mx: -1 }}>{children}</Box>}
		</div>
	);
};

const a11yProps = (index) => {
	return {
		id: `simple-tab-${index}`,
		"aria-controls": `simple-tabpanel-${index}`,
	};
};

const Navbar = () => {
	const [value, setValue] = useState(0);

	const handleChange = (event, newValue) => {
		setValue(newValue);
	};

	return (
		<Box>
			<AppBar
				position='static'
				sx={{
					borderRadius: 1,
					overflowX: "auto",
					"&::-webkit-scrollbar": { width: "16px" },
					"&::-webkit-scrollbar-track": { background: "#f1f1f1" },
					"&::-webkit-scrollbar-thumb": { background: "#888", borderRadius: "10px" },
					"&::-webkit-scrollbar-thumb:hover": { background: "#555" },
				}}
			>
				<Box sx={{ display: "flex", width: "max-content" }}>
					{/* Asegura el scroll horizontal */}
					<Tabs
						value={value}
						onChange={handleChange}
						aria-label='simple tabs example'
						sx={{
							"& .MuiTab-root": {
								color: "#FFF", // Color de las letras
								fontSize: "0.8rem", // Tamaño de la letra
								fontWeight: "bold", // Peso de la letra
							},
							"& .MuiTab-root.Mui-selected": {
								color: "#FFD700", // Color de la pestaña activa
							},
						}}
					>
						<Tab sx={{ mx: -0.8 }} label='Inicio' {...a11yProps(0)} />
						<Tab sx={{ mx: -0.8 }} label='Eventos' {...a11yProps(1)} />
						<Tab sx={{ mx: -0.8 }} label='Formacion' {...a11yProps(2)} />
						<Tab sx={{ mx: -0.8 }} label='Niños' {...a11yProps(3)} />
						<Tab sx={{ mx: -0.8 }} label='Jovenes' {...a11yProps(4)} />
						<Tab sx={{ mx: -0.8 }} label='Grupos en Casa' {...a11yProps(5)} />
						<Tab sx={{ mx: -0.8 }} label='Matrimonios' {...a11yProps(6)} />
						<Tab sx={{ mx: -0.8 }} label='Mujeres' {...a11yProps(7)} />
						<Tab sx={{ mx: -0.8 }} label='Hombres' {...a11yProps(8)} />
						<Tab sx={{ mx: -0.8 }} label='Dar' {...a11yProps(9)} />
						<Tab sx={{ mx: -0.8 }} label='Nosotros' {...a11yProps(10)} />
						<Tab sx={{ mx: -0.8 }} label='Ayuda' {...a11yProps(11)} />
					</Tabs>
				</Box>
			</AppBar>
			<TabPanel value={value} index={0}>
				<Inicio />
			</TabPanel>
			<TabPanel value={value} index={1}>
				<Eventos />
			</TabPanel>
			<TabPanel value={value} index={2}>
				<Formacion />
			</TabPanel>
			<TabPanel value={value} index={3}>
				<Ninos />
			</TabPanel>
			<TabPanel value={value} index={4}>
				<Jovenes />
			</TabPanel>
			<TabPanel value={value} index={5}>
				<Grupos />
			</TabPanel>
			<TabPanel value={value} index={6}>
				<Matrimonios />
			</TabPanel>
			<TabPanel value={value} index={7}>
				<Mujeres />
			</TabPanel>
			<TabPanel value={value} index={8}>
				<Hombres />
			</TabPanel>
			<TabPanel value={value} index={9}>
				<Dar />
			</TabPanel>
			<TabPanel value={value} index={10}>
				<Nosotros />
			</TabPanel>
			<TabPanel value={value} index={11}>
				<Contacto />
			</TabPanel>
		</Box>
	);
};

export default Navbar;
