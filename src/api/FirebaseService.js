import { createUserWithEmailAndPassword,signInWithEmailAndPassword,getAuth, signInWithPopup, GoogleAuthProvider,signOut    } from "firebase/auth";
import { auth } from "../../credencialesFireStore";
import { removeFromLocalStorage } from "../helpers/localStorageHelper";


// Función para registrar un nuevo usuario
export async function registrarUsuarioFB(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential; 
  } catch (error) {
    throw new Error( error.code);
  }
}
export async function autenticarUsuarioFB(email, password) {
 try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
   
    return user; 
  } catch (error) {
    throw new Error( error.code);
  }
}

export async function autenticarUsuarioConGoogle() {
  console.log("[ejecucion] autenticarUsuarioConGoogle()")
  //https://console.developers.google.com/  > credentials > OAuth 2.0 Client IDs
 const googleClientId =import.meta.env.VITE_CLIENT_ID_OAUTH 
    const provider = new GoogleAuthProvider();
     provider.setCustomParameters({
      'client_id': googleClientId
    });
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
     return user
     
    } catch (error) {
      console.log("Error en autenticarUsuarioConGoogle()")
      const errorCode = error.code;
      console.error(errorCode);
    }

}

export async function cerrarSesionUsuario() {
  try {
    await signOut(auth);
     removeFromLocalStorage("session")
     removeFromLocalStorage("sessionGoogle")
     window.location.reload();
  } catch (error) {
    console.error("Error al cerrar sesión:", error);
    throw new Error(error.code);
  }
}