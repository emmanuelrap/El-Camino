import React, { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, IconButton } from "@mui/material";
import axios from "axios";
import login from "../../api/login";
import { toast } from "react-toastify";
import { useEffect } from "react";

const LoginModal = ({ open, onLoginSuccess, setIsLoadingApp }) => {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");

	const handleLogin = async () => {
		setError("");
		setIsLoadingApp(true);
		try {
			// Aquí puedes reemplazar esta lógica con una llamada a tu backend
			const data = await login(username, password);
			toast.success("Inicio de sesión exitoso");
			onLoginSuccess();
		} catch (e) {
			setError("Usuario y/o Contraseña Inválidos.");
			setIsLoadingApp(false);
		}
	};

	return (
		<Dialog open={open} onClose={() => {}} aria-labelledby='form-dialog-title'>
			<DialogTitle id='form-dialog-title' sx={{ background: "#002e82", color: "white" }}>
				{" "}
				<strong>Autenticación </strong>
			</DialogTitle>
			<DialogContent sx={{ mt: 3 }}>
				<TextField autoFocus margin='dense' label='Usuario' type='text' fullWidth value={username} onChange={(e) => setUsername(e.target.value)} />
				<TextField margin='dense' label='Contraseña' type='password' fullWidth value={password} onChange={(e) => setPassword(e.target.value)} />
				{error && <p style={{ color: "red" }}>{error}</p>}
			</DialogContent>
			<DialogActions sx={{ mx: 2, mb: 2 }}>
				<Button sx={{ py: 1.5 }} variant='outlined' onClick={() => (window.location.href = "iglesiaelcamino.org.mx")} color='primary'>
					Regresar
				</Button>
				<Button sx={{ py: 1.5 }} variant='contained' fullWidth onClick={handleLogin} color='primary'>
					Ingresar
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default LoginModal;
