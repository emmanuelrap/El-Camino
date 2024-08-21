import { Grid, Box, Typography, Divider, IconButton, Stack } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import "./styleFooter.css";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Link } from "react-router-dom";
import { scrollToTop } from "../../utils/screen";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";

const ContactInfo = () => (
	<Box sx={{ borderRadius: 1, textAlign: "left" }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 4, fontWeight: "bold", lineHeight: 2.5 }}>
			IGLESIA
		</Typography>
		<Stack direction={"column"}>
			<a href='/#/nosotros' style={{ textDecoration: "none" }}>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Nosotros
				</Typography>
			</a>
			<a href='/#/se-parte/ninos' style={{ textDecoration: "none" }}>
				<Typography
					onClick={() => scrollToTop()}
					variant='body1'
					sx={{
						color: "#ffffff",
						lineHeight: 2.5,
					}}
				>
					Niños
				</Typography>
			</a>{" "}
			<a href='/#/se-parte/jovenes' style={{ textDecoration: "none" }}>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Jóvenes
				</Typography>
			</a>
			<a href='/#/se-parte/mujeres' style={{ textDecoration: "none" }}>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Mujeres
				</Typography>
			</a>
			<a href='/#/se-parte/matrimonios' style={{ textDecoration: "none" }}>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Matrimonios
				</Typography>
			</a>
		</Stack>
	</Box>
);

const handleClickCorreo = () => {
	console.log("SXDF");
	// Crear la URL del enlace con los parámetros de correo electrónico
	const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;
	// Abrir el enlace en una nueva pestaña o ventana
	window.open(mailtoLink);
};

const Contacto = () => (
	<Box sx={{ borderRadius: 1, textAlign: "left" }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 4, fontWeight: "bold", lineHeight: 2.5 }}>
			CONTACTO
		</Typography>
		<Grid container spacing={1}>
			<Grid item>
				<LocationOnIcon sx={{ color: "#e2b753", height: 18, mb: -1 }} />
			</Grid>
			<Grid item>
				<a href=' https://g.co/kgs/nnyvjdt' style={{ textDecoration: "none" }}>
					<Typography variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
						Campaña del Ébano #1817
					</Typography>
				</a>
			</Grid>
		</Grid>
		<Grid container spacing={1}>
			<Grid item>
				<PhoneIcon sx={{ color: "#e2b753", height: 18, mb: -1 }} />
			</Grid>
			<Grid item>
				<a
					href='https://wa.me/56946871854'
					style={{ textDecoration: "none" }}
					sx={{
						"&:hover": {
							color: "#d1a63b",
						},
					}}
				>
					<Typography variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
						+569 4687 1854
					</Typography>
				</a>
			</Grid>
		</Grid>
		<Grid container spacing={1}>
			<Grid item>
				<EmailIcon sx={{ color: "#e2b753", height: 18, mb: -1 }} />
			</Grid>
			<Grid item>
				<a
					href='mailto:ielcamino.oficial@gmail.com'
					style={{ textDecoration: "none" }}
					sx={{
						"&:hover": {
							color: "#d1a63b",
							textDecoration: "underline",
						},
					}}
				>
					<Typography variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
						ielcamino.oficial@gmail.com
					</Typography>
				</a>
			</Grid>
		</Grid>
		<Stack direction='row' sx={{ width: 100, justifyContent: "space-between", pt: 2 }}>
			<a href='https://www.instagram.com/iglesiaelcaminooficial?igsh=OWJmeGFxZ3lwbmJ0'>
				<InstagramIcon sx={{ color: "#e2b753", height: 25, width: 25 }} />
			</a>

			<a href='https://www.facebook.com/Ministerios.elcaminomex.Oficial'>
				<FacebookIcon sx={{ color: "#e2b753", height: 25, width: 25 }} />
			</a>

			<a href='https://www.youtube.com/@iglesiaelcamino4167'>
				<YouTubeIcon sx={{ color: "#e2b753", height: 28, width: 28 }} />
			</a>
		</Stack>
	</Box>
);

const Ayuda = () => (
	<Box sx={{ borderRadius: 1, textAlign: "left" }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 4, fontWeight: "bold", lineHeight: 2.5 }}>
			INFORMACIÓN
		</Typography>
		<Stack direction={"column"} sx={{ mx: "auto" }}>
			<a
				href='#/horarios'
				style={{ textDecoration: "none" }}
				sx={{
					"&:hover": {
						color: "primary", // Un poco más oscuro que #e2b753
						textDecoration: "underline",
						mx: "auto",
					},
				}}
			>
				<Typography variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Horarios
				</Typography>
			</a>
			<a
				href='https://www.google.com/maps?q=Campaña+del+Ébano+1817,+U.H.+Vicente+Guerrero,+Iztapalapa,+09200+Ciudad+de+México,+CDMX'
				style={{ textDecoration: "none" }}
				sx={{
					"&:hover": {
						color: "#d1a63b",
						textDecoration: "underline",
					},
				}}
			>
				<Typography variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Ubicación
				</Typography>
			</a>
			<a href='/#/dar' style={{ textDecoration: "none" }}>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Donativos
				</Typography>
			</a>

			{/* <a href='/#/administracion' style={{ textDecoration: "none" }}>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Login
				</Typography>
			</a> */}
		</Stack>
	</Box>
);

const ContactPage = () => {
	return (
		<Box sx={{ background: "#000", pt: 20, mb: { xs: -3.5, sm: 0 } }}>
			<Box sx={{ textAlign: "center", position: "relative" }}>
				<img src='/icons/el-camino-logo2.png' height={"80px"} alt='Animazing Logo' />
				<br /> <br />
				<Grid container sx={{ maxWidth: 1200, m: "auto", justifyContent: "space-between", pl: "16%" }}>
					{/* Columna 1: Categorías */}
					<Grid item xs={12} sm={4}>
						<Contacto />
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
			<Box sx={{ backgroundColor: "#021024", textAlign: "left", py: 1, width: "100%", mt: 3 }}>
				<Typography variant='body2' sx={{ color: "white", fontWeight: "bold", lineHeight: 2 }}>
					&copy; {new Date().getFullYear()}{" "}
					<a href='https://www.garmon.com.mx' style={{ color: "white", fontWeight: "bold", lineHeight: 2 }}>
						Garmon Solutions
					</a>
				</Typography>
			</Box>
		</Box>
	);
};

export default ContactPage;
