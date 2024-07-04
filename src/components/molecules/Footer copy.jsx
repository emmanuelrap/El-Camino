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
	<Box sx={{ p: 3, borderRadius: 1, textAlign: "center" }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 4, fontWeight: "bold", lineHeight: 2.5 }}>
			IGLESIA
		</Typography>
		<Stack direction={"column"} sx={{ textAlign: "left", pl: 12 }}>
			<a href='/#/nosotros'>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Nosotros
				</Typography>
			</a>
			<a href='/#/involucrate/ninos'>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Niños
				</Typography>
			</a>{" "}
			<a href='/#/involucrate/jovenes'>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Jóvenes
				</Typography>
			</a>
			<a href='/#/involucrate/mujeres'>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Mujeres
				</Typography>
			</a>
			<a href='/#/involucrate/matrimonios'>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Matrimonios
				</Typography>
			</a>
		</Stack>
	</Box>
);

const Contacto = () => (
	<Box sx={{ p: 3, borderRadius: 1, textAlign: "center" }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 4, fontWeight: "bold", lineHeight: 2.5 }}>
			CONTACTO
		</Typography>
		<Grid container spacing={1} alignItems='center'>
			<Grid item>
				<LocationOnIcon sx={{ color: "#e2b753", height: 18, mb: -0.6 }} />
			</Grid>
			<Grid item>
				<a href=' https://g.co/kgs/nnyvjdt' underline='none'>
					<Typography variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
						Campaña del Ébano #1817
					</Typography>
				</a>
			</Grid>
		</Grid>
		<Grid container spacing={1} alignItems='center'>
			<Grid item>
				<PhoneIcon sx={{ color: "#e2b753", height: 18, mb: -0.6 }} />
			</Grid>
			<Grid item>
				<a
					href='https://wa.me/56946871854'
					underline='none'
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
		<Grid container spacing={1} alignItems='center'>
			<Grid item>
				<EmailIcon sx={{ color: "#e2b753", height: 18, mb: -0.6 }} />
			</Grid>
			<Grid item>
				<Link
					href='mailto:ielcamino.oficial@gmail.com'
					underline='none'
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
				</Link>
			</Grid>
		</Grid>
		<Stack direction='row' sx={{ extAlign: "center", m: "auto", width: 100, justifyContent: "space-between", pt: 2 }}>
			<a href='https://www.facebook.com/Ministerios.elcaminomex.Oficial'>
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
	<Box sx={{ p: 3, borderRadius: 1, textAlign: "center", justifyContent: "center" }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 4, fontWeight: "bold", lineHeight: 2.5 }}>
			INFORMACIÓN
		</Typography>
		<Stack direction={"column"} sx={{ textAlign: "left", mx: "auto" }}>
			<Link
				href='/horarios'
				underline='none'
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
			</Link>
			<Link
				href='/ubicaciones'
				underline='none'
				sx={{
					"&:hover": {
						color: "#d1a63b",
						textDecoration: "underline",
					},
				}}
			>
				<Typography variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Ubicaciones
				</Typography>
			</Link>
			<a href='/#/dar'>
				<Typography onClick={() => scrollToTop()} variant='body1' sx={{ color: "#ffffff", lineHeight: 2.5 }}>
					Donativos
				</Typography>
			</a>
		</Stack>
	</Box>
);

const ContactPage = () => {
	return (
		<Box sx={{ background: "#000", pt: 8, m: "auto", mt: { xs: 0, sm: 0 }, mb: { xs: -3.5, sm: 0 } }}>
			<Box sx={{ textAlign: "center", position: "relative" }}>
				<img src='/icons/el-camino-logo2.png' height={"80px"} alt='Animazing Logo' />
				<Grid container spacing={3} sx={{ maxWidth: 1000, m: "auto" }}>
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
			<Box sx={{ backgroundColor: "#021024", textAlign: "center", py: 1, width: "100%" }}>
				<Typography variant='body2' sx={{ color: "white", fontWeight: "bold", lineHeight: 2.5 }}>
					&copy; {new Date().getFullYear()}{" "}
					<a href='https://www.garmon.com.mx' style={{ color: "white", fontWeight: "bold", lineHeight: 2.5 }}>
						Garmon Solutions
					</a>
				</Typography>
			</Box>
		</Box>
	);
};

export default ContactPage;
