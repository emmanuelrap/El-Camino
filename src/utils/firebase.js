
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import axios from "axios";
import { toast } from "react-toastify";
import { v4 as genID } from "uuid";
import { toSentenceCase } from "./strings";

// 1 Imagen
export const handleImageUpload = async (e, urlImage,idDocumento,propertyToUpdate, setIsLoadingApp, setReload) => {
     console.log("[ejecución] handleImageUpload()",urlImage,idDocumento,propertyToUpdate)
  try {
    // Eliminar imagen si se va a reemplazar...
    const pathImg = extractPathFromFirebaseUrl(urlImage);
    if (pathImg) {
      // se pudo obtener el path
      console.log("se pudo obtener el path")
      await deleteImageFirestore(pathImg);
    }

    // Subir imagen...
    const archivo = e.target.files[0];
    setIsLoadingApp(false);
    await handleSubirImagen(archivo, urlImage,idDocumento,propertyToUpdate, setIsLoadingApp, setReload);
  } catch (generalError) {
    toast.error("Ha ocurrido un error durante el proceso de carga de imagen.");
    setIsLoadingApp(false);
    console.error("Error general en handleImageUpload:", generalError);
  }
};

// ARRAY de imagenes
export const handleImagesUpload = async (file, urlImage,idDocumento,propertyToUpdate, setIsLoadingApp,setReload) => {
  try {
    const archivo = file;
    setIsLoadingApp(false);
    await handleSubirImagenes(archivo, urlImage,idDocumento,propertyToUpdate, setIsLoadingApp,setReload);
  } catch (generalError) {
    toast.error("Ha ocurrido un error durante el proceso de carga de imagen.");
    setIsLoadingApp(false);
    console.error("Error general en handleImageUpload:", generalError);
  }
};

// 1 Imagen
export const handleSubirImagen = async (file, urlImage,idDocumento,propertyToUpdate, setIsLoadingApp, setReload) => {
    console.log("handleImageUpload()")
  try {
    const dataImgUp = await uploadImageFirestore(file,idDocumento);
    const newUrl = dataImgUp.url;

    await axios.patch(import.meta.env.VITE_PERSONALIZATIONS_URL + "-update-image", {
      url: urlImage, // URL a buscar en el documento
      newData: newUrl, // Nueva url para reemplazar
      idDocumento:idDocumento,
      propertyToUpdate:propertyToUpdate
    });
    toast.success("Archivo Actualizado.");
  } catch (error) {
    toast.error("Error al subir Archivo.");
    console.error(error);
  } finally {
    setIsLoadingApp(false); // Oculta el indicador de carga
    setReload((prev) => !prev);
  }
};


// ARRAY de imagenes
export const handleSubirImagenes = async (file, urlImage,idDocumento,propertyToUpdate, setIsLoadingApp,setReload) => {
    console.log("handleImageUpload()")
  try {
    const dataImgUp = await uploadImageFirestore(file,idDocumento);
    const newUrl = dataImgUp.url;
    const body={
     // url: urlImage, // URL a buscar en el documento
      newData: newUrl, // Nueva url para reemplazar
      idDocumento:idDocumento,
      propertyToUpdate:propertyToUpdate
    }
    await axios.patch(import.meta.env.VITE_PERSONALIZATIONS_URL + "-add-image", body);

    toast.success("Imagen Guardada.");
  } catch (error) {
    toast.error("Error al subir Archivo.");
    console.error(error);
  } finally {
    setIsLoadingApp(false); // Oculta el indicador de carga
    setReload((prev) => !prev);
  }
};

export const uploadImageFirestore = async (file,idDocumento) => {
  console.log("[ejecucion] uploadImageFirestore")
  try {
   const folder=await toSentenceCase(idDocumento);
    const id = genID();
    const extension = file.name.split(".").pop();
    const pathImg = `Personalizacion/${folder}/${id}.${extension}`;
    const refArchivo = ref(getStorage(), pathImg);

    // Subir imagen a Firestore
    await uploadBytes(refArchivo, file);
    const urlImg = await getDownloadURL(refArchivo);
    console.log("urlImg", urlImg);
    return {
      url: urlImg,
      id: id,
      path: pathImg,
    };
  } catch (error) {
    console.error("Error en: uploadImageFirestore()", error);
    throw new Error("Error al subir la imagen a Firebase Storage");
  }
};

export const deleteImageFirestore = async (path) => {
  try {
    const refArchivo = ref(getStorage(), path);

    // Eliminar imagen de Firestore
    await deleteObject(refArchivo);
    toast.info("Archivo Anterior Eliminado.");
  } catch (error) {
    console.error("Error en: deleteImageFirestore()", error);
    toast.error("Archivo Anterior NO Eliminado.");
  }
};



export const extractPathFromFirebaseUrl = (url) => {
  try {
    const baseUrl = 'https://firebasestorage.googleapis.com/v0/b/';
    if (url.startsWith(baseUrl)) {
      const pathStartIndex = url.indexOf('/o/') + 3; // Encontrar el inicio del path
      const pathEndIndex = url.indexOf('?'); // Encontrar el final del path
      if (pathStartIndex !== -1 && pathEndIndex !== -1) {
        const path = url.substring(pathStartIndex, pathEndIndex);
        return decodeURIComponent(path); // Decodificar caracteres especiales
      }
    }
    return null;
  } catch (e) {
    return null;
  }
};

// Función para subir y manejar videos
export const handleVideoUpload = async (e, urlVideo, idDocumento,propertyToUpdate, setIsLoadingApp, setReload) => {
  console.log("handleVideoUpload()")
  try {
        const pathVid= extractPathFromFirebaseUrl(urlVideo);
    if (pathVid) {
      // se pudo obtener el path
      console.log("se pudo obtener el path")
      await deleteImageFirestore(pathVid);
    }
    // Subir video...
    const archivo = e.target.files[0];
    setIsLoadingApp(false);
    await handleSubirVideo(archivo, urlVideo, idDocumento,propertyToUpdate, setIsLoadingApp, setReload);
    
  } catch (generalError) {
    toast.error("Ha ocurrido un error durante el proceso de carga de video.");
    setIsLoadingApp(false);
    console.error("Error general en handleVideoUpload:", generalError);
  }
};

export const handleSubirVideo = async (file, urlVideo, idDocumento,propertyToUpdate, setIsLoadingApp, setReload) => {
  console.log("handleSubirVideo()")
  try {
    const dataVideoUp = await uploadVideoFirestore(file, idDocumento);
    const newUrl = dataVideoUp.url;

    await axios.patch(import.meta.env.VITE_PERSONALIZATIONS_URL + "-update-image", {
      url: urlVideo, // URL a buscar en el documento
      newData: newUrl, // Nueva url para reemplazar
      idDocumento: idDocumento,
      propertyToUpdate:propertyToUpdate
    });
    toast.success("Video Actualizado.");
  } catch (error) {
    toast.error("Error al subir video.");
    console.error(error);
  } finally {
    setIsLoadingApp(false); // Oculta el indicador de carga
    setReload((prev) => !prev);
  }
};

export const uploadVideoFirestore = async (file, idDocumento) => {
  try {
    const folder = await toSentenceCase(idDocumento);
    const id = genID();
    const extension = file.name.split(".").pop();
    const pathVideo = `Personalizacion/${folder}/${id}.${extension}`;
    const refArchivo = ref(getStorage(), pathVideo);

    // Subir video a Firestore
    await uploadBytes(refArchivo, file);
    const urlVideo = await getDownloadURL(refArchivo);
    console.log("urlVideo", urlVideo);
    return {
      url: urlVideo,
      id: id,
      path: pathVideo,
    };
  } catch (error) {
    console.error("Error en: uploadVideoFirestore()", error);
    throw new Error("Error al subir el video a Firebase Storage");
  }
};

export const deleteVideoFirestore = async (path) => {
  try {
    const refArchivo = ref(getStorage(), path);

    // Eliminar imagen de Firestore
    await deleteObject(refArchivo);
    toast.info("Archivo Anterior Eliminado.");
  } catch (error) {
    console.error("Error en: deleteImageFirestore()", error);
    toast.error("Archivo Anterior NO Eliminado.");
  }
};