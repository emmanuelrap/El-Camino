import axios from "axios";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

export function updateUser( idUser,values) {
  return new Promise((resolve, reject) => {
    axios.patch(
      `${import.meta.env.VITE_USERS_URL}/${idUser}`,
      values
    )
      .then((response) => {
        if (!response.data.success) {
          console.error("No se pudo realizar correctamente la petición updateProduct():", data);
          reject(response);
        } else {
          resolve(response);
        }
      })
      .catch((error) => {
        console.error("Error en updateUser():", error);
        reject(error);
      });
  });
}

export function updateEvent( id,values) {
  return new Promise((resolve, reject) => {
    axios.patch(
      `${import.meta.env.VITE_EVENTS_URL}/${id}`,
      values
    )
      .then((response) => {
        if (!response.data.success) {
          console.error("No se pudo realizar correctamente la petición updateEvent():", response.data);
          reject(response);
        } else {
          resolve(response);
        }
      })
      .catch((error) => {
        console.error("Error en updateEvent():", error);
        reject(error);
      });
  });
}

export function updatePersonalization( id,values) {
  return new Promise((resolve, reject) => {
    axios.patch(
      `${import.meta.env.VITE_PERSONALIZATIONS_URL}/${id}`,
      values
    )
      .then((response) => {
        
        if (!response.data.success) {
          console.error("No se pudo realizar correctamente la petición updatePersonalization():", response.data);
          reject(response);
        } else {
      //     Swal.fire({
      //     icon: "success",
      //     title: "¡Éxito!",
      //     text: "Se guardaron sus cambios Correctamente",
      //     confirmButtonText: "Aceptar",
			// });
           resolve(response);
      //   
      toast.success("Cambios Guardados")
    }
      })
      .catch((error) => {
        console.error("Error en updatePersonalization():", error);
        toast.error("No se pudo actualizar los datos, intente de nuevo");
        reject(error);
      });
  });
}

export function updateProduct(values, idProduct) {
  return new Promise((resolve, reject) => {
    axios.patch(
      `${import.meta.env.VITE_PRODUCTS_URL}/${idProduct}`,
      values
    )
      .then((response) => {
        if (!response.data.success) {
          console.error("No se pudo realizar correctamente la petición updateProduct():", response.data);
          reject(response);
        } else {
          resolve(response);
        }
      })
      .catch((error) => {
        console.error("Error en updateProduct():", error);
        reject(error);
      });
  });
}


// export function updateAppSettings(values, id) {
//   console.log("> updateAppSettings()")
//   return new Promise((resolve, reject) => {
//     axios.patch(
//       `${import.meta.env.VITE_APP_SETTINGS_URL}/${id}`,
//       values
//     )
//       .then((response) => {
//         if (!response.data.success) {
//           console.error("No se pudo realizar correctamente la petición updateAppSettings():", response.data);
//           reject(response);
//         } else {
//           resolve(response);
//         }
//       })
//       .catch((error) => {
//         console.error("Error en updateAppSettings():", error);
//         reject(error);
//       });
//   });
// }

export function updatePost(values, idPost) {
  return new Promise((resolve, reject) => {
    axios.patch(
      `${import.meta.env.VITE_POST_URL}/${idPost}`,
      values
    )
      .then((response) => {
        if (!response.data.success) {
          console.error("No se pudo realizar correctamente la petición updatePost():", response.data);
          reject(response);
        } else {
          resolve(response);
        }
      })
      .catch((error) => {
        console.error("Error en updatePost():", error);
        reject(error);
      });
  });
}

export function updateOrder(values, id) {
  return new Promise((resolve, reject) => {
    axios.patch(
      `${import.meta.env.VITE_ORDERS_URL}/${id}`,
      values
    )
      .then((response) => {
        if (!response.data.success) {
          console.error("No se pudo realizar correctamente la petición updatePost():", response.data);
          reject(response);
        } else {
          resolve(response);
        }
      })
      .catch((error) => {
        console.error("Error en updatePost():", error);
        reject(error);
      });
  });
}

export function updateProductStatusByOrder(values, productId, orderId) {
  return new Promise((resolve, reject) => {
    axios.put(
      `${import.meta.env.VITE_ORDERS_URL}/update-product-status-by-order/${productId}/${orderId}`,
      values
    )
      .then((response) => {
        if (!response.data.success) {
          console.error("No se pudo realizar correctamente la petición updatePost():", response.data);
          reject(response);
        } else {
          resolve(response);
        }
      })
      .catch((error) => {
        console.error("Error en updatePost():", error);
        reject(error);
      });
  });
}


