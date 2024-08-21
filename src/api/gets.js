
import axios from "axios";
import { toast } from "react-toastify";

export function getProducts() {
  return new Promise((resolve, reject) => {
    axios.get(import.meta.env.VITE_PRODUCTS_URL)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getProducts():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getProducts():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getProducts():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

export function getProductById(productId) {
  return new Promise((resolve, reject) => {
    axios.get(`${import.meta.env.VITE_PRODUCT_URL}/${productId}`)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getProducts():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getProducts():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getProductById():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}


export function getEvents() {
  return new Promise((resolve, reject) => {
    axios.get(import.meta.env.VITE_EVENTS_URL)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getEvent():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getLists():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getEvent():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}


export function getPurchases() {
  return new Promise((resolve, reject) => {
    axios.get(import.meta.env.VITE_PURCHASES_URL)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getPurchases():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getPurchases():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getPurchases():", error);
           
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

export function getEventPurchases(idEvent) {
  return new Promise((resolve, reject) => {
    axios.get(import.meta.env.VITE_PURCHASES_URL+"/"+idEvent)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getEventPurchases():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getEventPurchases():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getEventPurchases():",  error.response.data.error);
        if(error.response?.data?.error == "Compras no encontradas")
        toast.info("No se encontraron Ventas para este evento")
      else
          toast.error("No se pudieron recuperar los asistentes")
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

export function getPurchase(id) {
  console.log("getPurchase()")
  return new Promise((resolve, reject) => {
    axios.get(import.meta.env.VITE_PURCHASE_URL+"/"+id)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getPurchase():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getPurchase():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getPurchase():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}


export function getPersonalizations() {
  console.log("[ejecucion] getPersonalizations()")
  return new Promise((resolve, reject) => {
    axios.get(import.meta.env.VITE_PERSONALIZATIONS_URL)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getPersonalizations():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getPersonalizations():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getPersonalizations():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

export function getPersonalizationByID(id) {
  return new Promise((resolve, reject) => {
    axios.get(import.meta.env.VITE_PERSONALIZATION_URL+"/"+id)
      .then((response) => {
        const data = response.data;
        console.log("datadata",data)
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getPersonalizationByID():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getPersonalizationByID():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getPersonalizationByID():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}


export function getUsers() {
  return new Promise((resolve, reject) => {
      axios.get(import.meta.env.VITE_USERS_URL)
    .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getUsers():", data);
          reject(data); 
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getUsers():");
          resolve([]); 
        } else  {
          console.log("getUsers -> USUARIOS", data.data);
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getUsers():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

export function getUser(user) {
  return new Promise((resolve, reject) => {
      axios.get(import.meta.env.VITE_USER_URL)
    .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getUsers():", data);
          reject(data); 
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getUsers():");
          resolve([]); 
        } else  {
          console.log("getUsers -> USUARIOS", data.data);
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getUsers():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}


export function updateEvent() {
  return new Promise((resolve, reject) => {
    axios.get(import.meta.env.VITE_EVENTS_URL)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getEvent():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getLists():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getEvent():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}



export function searchProducts(text) {
  return new Promise((resolve, reject) => {
    axios.get(`${import.meta.env.VITE_PRODUCTS_URL}/search/${text}`)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición searchProducts():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para searchProducts():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en searchProducts():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

export function getLists() {
  return new Promise((resolve, reject) => {
    axios.get(import.meta.env.VITE_EVENTS_URL)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getEvent():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getLists():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getEvent():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}



// Función para verificar si un usuario existe y obtener su rol
export const getExisteUser = async (email) => {
  console.log("[ejecución] getExisteUser")
  try {
    // Realizar la solicitud a la API
   const response=  await axios.get(`${import.meta.env.VITE_USERS_URL}/existe-usuario?email=${email}`);
    console.log("response",response)
    // Verificar la respuesta de la API
    const data = response.data.data; // Obtener los datos de la respuesta
    
    if (data.encontrado) {
      // Si se encuentra el usuario, mostrar el rol
    
      console.log(`Usuario encontrado. Rol: ${data.rol}`);  
      return true
    } else {
      // Si no se encuentra el usuario, mostrar un mensaje de usuario no encontrado
      console.log('Usuario no encontrado.');
      return false
    }
  } catch (error) {
    // Manejar errores de la solicitud
    console.error('Error al verificar el usuario:', error);
    
  }
};





export function getPosts() {
  return new Promise((resolve, reject) => {
      axios.get(import.meta.env.VITE_POST_URL)
    .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getPosts():", data);
          reject(data); 
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getPosts():");
          resolve([]); 
        } else  {
          console.log("getPosts -> SERVICES", data.data);
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getPosts():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

export function getNewOrderID() {
  return new Promise((resolve, reject) => {
      axios.get(import.meta.env.VITE_ORDERS_URL+"/get-new-id")
    .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getNewOrderID():", data);
          reject(data); 
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getNewOrderID():");
          resolve([]); 
        } else  {
          console.log("getNewOrderID -> SERVICES", data.data);
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getNewOrderID():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}



export function getForgotPassword(email) {
  return new Promise((resolve, reject) => {
    console.log("[ejecucion] getForgotPassword()",email)
      axios.get(`${import.meta.env.VITE_URL_SERVER}/forgot-password/${email}`)
    .then((response) => {
      console.log("response",response)
        //const data = response.data;
        // console.log("getForgotPassword()", data);
        // if (!data.success) {
        //   console.error("No se pudo realizar correctamente la petición getForgotPassword():", data);
        //   reject(data); 
        // } else if (data.length === 0) {
        //   console.info("🛈 No se encontraron elementos para getForgotPassword():");
        //   resolve([]); 
        // } else  {
        //   console.log("getForgotPassword -> SERVICES", data.data);
        //   resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        // }
      })
      .catch((error) => {
        console.error("Error en getForgotPassword():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

export function getOrders() {
  return new Promise((resolve, reject) => {
      axios.get(import.meta.env.VITE_ORDERS_URL)
    .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getOrders():", data);
          reject(data); 
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getOrders():");
          resolve([]); 
        } else  {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getOrders():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}


export function getOrderByIdOrder(idOrder) {
  return new Promise((resolve, reject) => {
      axios.get(import.meta.env.VITE_ORDERS_URL+"/get-by-idorder/"+idOrder)
    .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getOrders():", data);
          reject(data); 
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getOrders():");
          resolve([]); 
        } else  {
          console.log("getOrders -> SERVICES", data.data);
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getOrders():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

export function getClientOrders(correo) {
  return new Promise((resolve, reject) => {
      axios.get(import.meta.env.VITE_ORDERS_URL+"/get-by-email/"+correo)
    .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getOrders():", data);
          reject(data); 
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getOrders():");
          resolve([]); 
        } else  {
          console.log("getOrders -> SERVICES", data.data);
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getOrders():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

export function getTempProducts() {
  return new Promise((resolve, reject) => {
    axios.get(`${import.meta.env.VITE_PRODUCTS_URL}/fast`)
      .then((response) => {
        const data = response.data;
        if (!data.success) {
          console.error("No se pudo realizar correctamente la petición getFastProducts():", data.error);
          reject(data); // Rechaza la promesa con la respuesta si no fue exitosa
        } else if (data.length === 0) {
          console.info("🛈 No se encontraron elementos para getFastProducts():");
          resolve([]); 
        } else if (data) {
          resolve(JSON.parse(JSON.stringify(data.data))); // Resuelve la promesa y hace una copia profunda
        }
      })
      .catch((error) => {
        console.error("Error en getFastProducts():", error);
        reject(error); // Rechaza la promesa en caso de error
      });
  });
}

