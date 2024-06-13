import appFirebase from "../../credencialesFireStore";
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { v4 as genID } from "uuid";
import { fileModel } from "../models/product";

/**
 * Returns the string | ArrayBuffer | null for the given {@link File}.
 * @public
 * @param file - {@link File} to get the base64 data.
 * @returns A `Promise` that resolves with the base64
 */
export const getBase64 = file =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
});

/**
 * Returns the string | ArrayBuffer | null for the given {@link File}.
 * @public
 * @param file - {@link File} to get the base64 data.
 * @returns A `Promise` that resolves with the base64
 */
export const getBase64WithSequence = (file, sequence )=>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve({path: reader.result, sequence});
      reader.onerror = (error) => reject(error);
});

/**
 * Returns the string | ArrayBuffer | null for the given {@link File}.
 * @public
 * @param file - {@link File} to get the base64 data.
 * @returns A `Promise` that resolves with the base64
 */
export const getBase64ByFormat = (file, fileType, format) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(`data:${fileType}/${format};base64,${reader.result.replace('data:', '').replace(/^.+,/, '')}`);
      reader.onerror = (error) => reject(error);
});

export const uploadImage = (file, sequence, folder) =>
    new Promise(async (resolve, reject)=>{
        let aux_file = fileModel();
        [aux_file.fileType, aux_file.format] = file.type.split("/"),
        aux_file.fileType = aux_file.fileType.toUpperCase(),
        aux_file.main = false,
        aux_file.sequence = sequence;
        [aux_file.path, aux_file._location] = await uploadImageFirestore(file.originFileObj, folder);
        resolve(aux_file)
    })

export const downloadImageFile = (file) => {
    return new Promise((resolve, reject) => {
        getDownloadURL(ref(getStorage(appFirebase), file._location))
            .then((url) => {

                const xhr = new XMLHttpRequest();
                xhr.responseType = 'blob';
                xhr.onload = async (event) => {
                    let file2Up =  new File([xhr.response], "tempFile.jpg")
                    let blobImg = await getBase64ByFormat(file2Up, file.fileType.toLowerCase(), file.format.toLowerCase())
                    resolve({
                        name: file2Up.name,
                        lastModified: file2Up.lastModified,
                        size: file2Up.size,
                        type: file2Up.type,
                        originFileObj: file2Up,
                        thumbUrl: blobImg,
                        _location: file._location,
                        stage: "preview",
                        sequence: file.sequence
                    })
                };
                xhr.open('GET', url);
                xhr.send();
            })
            .catch((error) => {
                console.error("Error [downloadImageFile][getDownloadURL]", error);
                reject(error); // Rechaza la promesa en caso de error
            });
    });
}

/**
 * Returns array composed by public image url and firebase path.
 * @public
 * @param file - {@link File} that will be uploaded to firebase starage
 * @param folder - folder inside of images folder
 * @returns An `Array` composed by public image url and firebase path
 */
export const uploadImageFirestore = async (file, folder) => {
    try {
        const id = genID();
        const extension = file.name.split(".").pop();
        const pathImg = `images/${folder}/${id}.${extension}`;
        const refArchivo = ref(getStorage(appFirebase), pathImg);

        // Subir imagen a Firestore
        await uploadBytes(refArchivo, file);
        const urlImg = await getDownloadURL(refArchivo);
        return [urlImg, refArchivo._location.path_]
    } catch (error) {
        console.error("Error en: uploadImageFirestore()", error);
        throw new Error("Error al subir la imagen a Firebase Storage");
    }
};

// Delete the file
export const deleteImageFirestore = async (location) => {
    try {
        return new Promise((resolve, reject) => {
            deleteObject(ref(getStorage(appFirebase), location)).then(() => {
                // 
                resolve({message: "File deleted successfully"})
            }).catch((error) => {
                console.error("Error [deleteImageFirestore][deleteObject]", error);
                reject(error); // Rechaza la promesa en caso de error
            });
        })
    } catch (error) {
        console.error("Error en: deleteImageFirestore()", error);
        throw new Error("Error deleting file");
    }
}