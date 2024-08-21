import { Grid, Box, Typography, Divider, IconButton, Stack } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";

const ContactInfo = () => (
	<Box sx={{ textAlign: "left" }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 2, fontWeight: "bold" }}>
			IGLESIA
		</Typography>
		<Stack direction={"column"} spacing={1} sx={{ mx: "auto" }}>
			<a href='/#/eventos' style={{ textDecoration: "none" }}>
				<Typography variant='body1' sx={{ color: "#ffffff" }}>
					Eventos
				</Typography>
			</a>
			<a href='/#/se-parte/formacion' style={{ textDecoration: "none" }}>
				<Typography variant='body1' sx={{ color: "#ffffff" }}>
					Sé parte
				</Typography>
			</a>
			<a href='/#/nosotros' style={{ textDecoration: "none" }}>
				<Typography variant='body1' sx={{ color: "#ffffff" }}>
					Nosotros
				</Typography>
			</a>
			<a href='/#/ayuda' style={{ textDecoration: "none" }}>
				<Typography variant='body1' sx={{ color: "#ffffff" }}>
					Ayuda
				</Typography>
			</a>
		</Stack>
	</Box>
);

const Contacto = () => (
	<Box sx={{ textAlign: "left" }}>
		<Stack direction='row' sx={{ justifyContent: "center", pt: 3 }} spacing={2}>
			<a href='https://www.instagram.com/iglesiaelcaminooficial?igsh=OWJmeGFxZ3lwbmJ0'>
				<InstagramIcon sx={{ color: "#e2b753", height: 30, width: 30 }} />
			</a>
			<a href='https://www.facebook.com/Ministerios.elcaminomex.Oficial'>
				<FacebookIcon sx={{ color: "#e2b753", height: 30, width: 30 }} />
			</a>
			<a href='https://www.youtube.com/@iglesiaelcamino4167'>
				<YouTubeIcon sx={{ color: "#e2b753", height: 35, width: 35, mt: -0.25 }} />
			</a>
		</Stack>
	</Box>
);

const Ayuda = () => (
	<Box sx={{ textAlign: "left" }}>
		<Typography variant='h6' sx={{ color: "#e2b753", mb: 2, fontWeight: "bold" }}>
			INFORMACIÓN
		</Typography>
		<Stack direction={"column"} spacing={1} sx={{ mx: "auto" }}>
			<a href='#/horarios' style={{ textDecoration: "none" }}>
				<Typography variant='body1' sx={{ color: "#ffffff" }}>
					Horarios
				</Typography>
			</a>
			<a href='https://www.google.com/maps?q=Campaña+del+Ébano+1817,+U.H.+Vicente+Guerrero,+Iztapalapa,+09200+Ciudad+de+México,+CDMX' style={{ textDecoration: "none" }}>
				<Typography variant='body1' sx={{ color: "#ffffff" }}>
					Ubicacion
				</Typography>
			</a>
			<a href='/#/dar' style={{ textDecoration: "none" }}>
				<Typography variant='body1' sx={{ color: "#ffffff" }}>
					Donativos
				</Typography>
			</a>
		</Stack>
	</Box>
);

const FooterMob = () => {
	return (
		<Box sx={{ background: "#000", pt: 20, pb: 2 }}>
			<Box sx={{ textAlign: "center" }}>
				<img src='/icons/el-camino-logo2.png' height={"80px"} alt='Animazing Logo' />
				<br /> <br />
				<Grid container sx={{ maxWidth: 600, m: "auto", px: 2, mt: 2 }}>
					{/* Columna 1: Contacto */} <Grid item xs={1.5} />
					<Grid item xs={4.5}>
						<Ayuda />
					</Grid>
					<Grid item xs={1.5} />
					{/* Columna 3: Información de Contacto */}
					<Grid item xs={4.5}>
						<ContactInfo />
					</Grid>
				</Grid>
				<br />
				<Grid item xs={12}>
					<Contacto />
				</Grid>
				<br />
				{/* Columna 2: Ayuda */}
			</Box>
			<Box sx={{ backgroundColor: "#021024", textAlign: "center", py: 2, mt: 1, mb: -3 }}>
				<Typography variant='body2' sx={{ color: "white", fontWeight: "bold" }}>
					&copy; {new Date().getFullYear()}{" "}
					<a href='https://www.garmon.com.mx' style={{ color: "white", fontWeight: "bold" }}>
						Garmon Solutions
					</a>
				</Typography>
			</Box>
		</Box>
	);
};

export default FooterMob;
