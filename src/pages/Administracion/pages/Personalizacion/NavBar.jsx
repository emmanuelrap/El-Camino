import React, { useState } from "react";
import { AppBar, Tabs, Tab, Box } from "@mui/material";
import Inicio from "./Tabs/Inicio";
import { getPersonalizations } from "../../../../api/gets";
import { useEffect } from "react";
import Eventos from "./Tabs/Eventos";
import Ninos from "./Tabs/Ninos";
import Jovenes from "./Tabs/Jovenes";
import Grupos from "./Tabs/Grupos";
import Matrimonios from "./Tabs/Matrimonios";
import Mujeres from "./Tabs/Mujeres";
import Dar from "./Tabs/Dar";
import Nosotros from "./Tabs/Nosotros";
import Contacto from "./Tabs/Contacto";

const TabPanel = (props) => {
	const { children, value, index, ...other } = props;

	return (
		<div role='tabpanel' hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
			{value === index && <Box sx={{ p: 3 }}>{children}</Box>}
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
			<AppBar position='static' sx={{ borderRadius: 1 }}>
				<Tabs
					value={value}
					onChange={handleChange}
					aria-label='simple tabs example'
					sx={{
						"& .MuiTab-root": {
							color: "#FFF", // Color de las letras
							fontSize: "0.9rem", // Tamaño de la letra
							fontWeight: "bold", // Peso de la letra
						},
						"& .MuiTab-root.Mui-selected": {
							color: "#FFD700", // Color de la pestaña activa
						},
					}}
				>
					<Tab label='Inicio' {...a11yProps(0)} />
					<Tab label='Eventos' {...a11yProps(1)} />
					<Tab label='Niños' {...a11yProps(2)} />
					<Tab label='Jovenes' {...a11yProps(3)} />
					<Tab label='Grupos en Casa' {...a11yProps(4)} />
					<Tab label='Matrimonios' {...a11yProps(5)} />
					<Tab label='Mujeres' {...a11yProps(6)} />
					{/* <Tab label='Mensajes' {...a11yProps(7)} /> */}
					<Tab label='Dar' {...a11yProps(7)} />
					<Tab label='Nosotros' {...a11yProps(8)} />
					<Tab label='Contacto' {...a11yProps(9)} />
				</Tabs>
			</AppBar>
			<TabPanel value={value} index={0}>
				<Inicio />
			</TabPanel>
			<TabPanel value={value} index={1}>
				<Eventos />
			</TabPanel>
			<TabPanel value={value} index={2}>
				<Ninos />
			</TabPanel>
			<TabPanel value={value} index={3}>
				<Jovenes />
			</TabPanel>
			<TabPanel value={value} index={4}>
				<Grupos />
			</TabPanel>
			<TabPanel value={value} index={5}>
				<Matrimonios />
			</TabPanel>
			<TabPanel value={value} index={6}>
				<Mujeres />
			</TabPanel>
			<TabPanel value={value} index={7}>
				<Dar />
			</TabPanel>
			<TabPanel value={value} index={8}>
				<Nosotros />
			</TabPanel>
			<TabPanel value={value} index={9}>
				<Contacto />
			</TabPanel>
			<TabPanel value={value} index={10}>
				Contenido de la Pestaña 11
			</TabPanel>
		</Box>
	);
};

export default Navbar;
