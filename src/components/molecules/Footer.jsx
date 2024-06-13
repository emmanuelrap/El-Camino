import React from "react";
import { Box, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

const Footer = () => {
	return (
		<Box
			sx={{
				backgroundColor: "#f5c632",
				py: 2,

				// borderTopLeftRadius: "50px",
				// borderTopRightRadius: "50px",
				borderBottomLeftRadius: 0,
				borderBottomRightRadius: 0,
				border: 1,
				borderColor: "#FFF",
			}}
		>
			<div
				style={{
					margin: "0 auto",
					textAlign: "center",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<div
					className='col-xs-12 col-sm-7 text-center footer-icons'
					style={{
						height: "auto", // Cambiar a "auto" para reducir el espacio vertical
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
					}}
				>
					<ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
						<li style={{ display: "inline-block", marginRight: "10px" }}>
							<a href='https://www.facebook.com/animazing.mexico' target='_blank' rel='noopener noreferrer'>
								<IconButton style={{ fontSize: "36px", padding: "8px" }}>
									{" "}
									{/* Ajustar el padding */}
									<FacebookIcon style={{ fontSize: "36px", color: "white" }} />
								</IconButton>
							</a>
						</li>
						<li style={{ display: "inline-block", marginRight: "10px" }}>
							<a href='https://wa.me/5213111420832' target='_blank' rel='noopener noreferrer'>
								<IconButton style={{ fontSize: "36px", padding: "8px" }}>
									<WhatsAppIcon style={{ fontSize: "36px", color: "white" }} />
								</IconButton>
							</a>
						</li>

						<li style={{ display: "inline-block", marginRight: "10px" }}>
							<a href='https://www.facebook.com/animazing.mexico' target='_blank' rel='noopener noreferrer'>
								<IconButton style={{ fontSize: "36px", padding: "8px" }}>
									{" "}
									{/* Ajustar el padding */}
									<InstagramIcon style={{ fontSize: "36px", color: "white" }} />
								</IconButton>
							</a>
						</li>
					</ul>
				</div>
			</div>
		</Box>
	);
};

export default Footer;
