import { Grid, Box, Typography, Divider, IconButton } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import "./styleFooter.css";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const ContactInfo = () => (
	<Box sx={{ p: 3, bgcolor: "#213244", borderRadius: 1 }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 2 }}>
			Iglesia
		</Typography>
		<Typography variant='body1' sx={{ color: "#ffffff" }}>
			Nosotros
		</Typography>
		<Typography variant='body1' sx={{ color: "#ffffff" }}>
			Adolescentes
		</Typography>
		<Typography variant='body1' sx={{ color: "#ffffff" }}>
			Niños
		</Typography>
		<Typography variant='body1' sx={{ color: "#ffffff" }}>
			Mujeres
		</Typography>
		<Typography variant='body1' sx={{ color: "#ffffff" }}>
			Familias
		</Typography>
	</Box>
);

const Categories = () => (
	<Box sx={{ p: 3, bgcolor: "#213244", borderRadius: 1, textAlign: "center", display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center", height: "100%" }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 2 }}>
			Contacto
		</Typography>
		<Grid container spacing={1} alignItems='center'>
			<Grid item>
				<LocationOnIcon sx={{ color: "#e2b753" }} />
			</Grid>
			<Grid item>
				<Typography variant='body1' sx={{ color: "#ffffff" }}>
					cdmx
				</Typography>
			</Grid>
		</Grid>
		<Grid container spacing={1} alignItems='center'>
			<Grid item>
				<PhoneIcon sx={{ color: "#e2b753" }} />
			</Grid>
			<Grid item>
				<Typography variant='body1' sx={{ color: "#ffffff" }}>
					+56946871854
				</Typography>
			</Grid>
		</Grid>
		<Grid container spacing={1} alignItems='center'>
			<Grid item>
				<EmailIcon sx={{ color: "#e2b753" }} />
			</Grid>
			<Grid item>
				<Typography variant='body1' sx={{ color: "#ffffff" }}>
					contacto@elcamino.com
				</Typography>
			</Grid>
		</Grid>
	</Box>
);

const Ayuda = () => (
	<Box sx={{ p: 3, bgcolor: "#213244", borderRadius: 1 }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 2 }}>
			Información
		</Typography>
		<Typography variant='body1' sx={{ color: "#ffffff" }}>
			Horarios
		</Typography>

		<Typography variant='body1' sx={{ color: "#ffffff" }}>
			Ubicaciones
		</Typography>
		<Typography variant='body1' sx={{ color: "#ffffff" }}>
			Donativos
		</Typography>
	</Box>
);

const ContactPage = () => {
	return (
		<Box sx={{ m: "auto", mt: { xs: 0, sm: 0 }, mb: { xs: -3.5, sm: 0 } }}>
			<Box sx={{ background: "#213244", pt: 3, textAlign: "center", position: "relative" }}>
				<img src='/icons/el-camino-logo2.png' height={"80px"} alt='Animazing Logo' />
				<Grid container spacing={3} sx={{ maxWidth: 1000, m: "auto" }}>
					{/* Columna 1: Categorías */}
					<Grid item xs={12} sm={4}>
						<Categories />
					</Grid>
					{/* Columna 2: Ayuda */}
					<Grid item xs={12} sm={4}>
						<Ayuda />
					</Grid>
					{/* Columna 3: Información de Contacto */}
					<Grid item xs={12} sm={4}>
						<ContactInfo />
					</Grid>
				</Grid>
			</Box>
			<Box sx={{ backgroundColor: "#000", textAlign: "center", py: 1, width: "100%" }}>
				<Typography variant='body2' sx={{ color: "white", fontWeight: "bold" }}>
					&copy; {new Date().getFullYear()}{" "}
					<a href='https://www.garmon.com' style={{ color: "white", fontWeight: "bold" }}>
						Garmon Solutions
					</a>
				</Typography>
			</Box>
		</Box>
	);
};

export default ContactPage;
