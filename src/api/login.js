import axios from "axios";

async function login(identifier, password) {
  try {
    const response = await axios.post(import.meta.env.VITE_LOGIN_URL, {
      identifier,
      password
    });
    
    // Guardar el token en el localStorage o manejarlo según tu necesidad
    localStorage.setItem('token', response.data.token);
    
    // Devuelve la respuesta completa si necesitas más datos
    return response.data;
  } catch (error) {
    console.error('Error al iniciar sesión:', error.response ? error.response.data : error.message);
    throw error;
  }
}

export default login;
