import axios from 'axios';

export function postEvent(data) {
  console.log("[ejecución] postEvent()", data)
  return new Promise((resolve, reject) => {
    axios.post(import.meta.env.VITE_EVENTS_URL, data)
      .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postEvent():", error);
        reject(error); 
      });
  });
}

export function postPurchase(data) {
  console.log("[ejecución] postPurchase()", data)
  return new Promise((resolve, reject) => {
    axios.post(import.meta.env.VITE_PURCHASES_URL, data)
      .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postPurchase():", error);
        reject(error); 
      });
  });
}

export function postDonation(data) {
  console.log("[ejecución] postDonation()", data)
  return new Promise((resolve, reject) => {
    axios.post(import.meta.env.VITE_DONATIONS_URL, data)
      .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postDonation():", error);
        reject(error); 
      });
  });
}

export function postSessionStripe(data) {
  console.log("[ejecución] postSessionStripe()", data)
  return new Promise((resolve, reject) => {
    axios.post(import.meta.env.VITE_SESSION_STRIPE_URL, data)
      .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postSessionStripe():", error);
        reject(error); 
      });
  });
}

export function postSessionStripeDonation(data) {
  console.log("[ejecución] postSessionStripeDonation()", data)
  return new Promise((resolve, reject) => {
    axios.post(import.meta.env.VITE_SESSION_STRIPE_DONATIONS_URL, data)
      .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postSessionStripeDonation():", error);
        reject(error); 
      });
  });
}


export function postUser(data) {
  console.log("[ejecución] postUser()", data)
  return new Promise((resolve, reject) => {
    axios.post(import.meta.env.VITE_USERS_URL, data)
      .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postUser():", error);
        reject(error); 
      });
  });
}


export function postProduct(product) {
  console.log("[ejecución] postProduct()",product)
  return new Promise((resolve, reject) => {
    axios.post(import.meta.env.VITE_PRODUCTS_URL, product)
   .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postProduct():", error);
        reject(error); 
      });
      
  });
}

export function postFastProduct(product) {
  console.log("[ejecución] postFastProduct()",product)
  return new Promise((resolve, reject) => {
    axios.post(`${import.meta.env.VITE_PRODUCTS_URL}/fast`, product)
   .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postFastProduct():", error);
        reject(error); 
      });
      
  });
}

export function postPost(data) {
  console.log("[ejecución] postPost()", data)
  return new Promise((resolve, reject) => {
    axios.post(import.meta.env.VITE_POST_URL, data)
      .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postPost():", error);
        reject(error); 
      });
  });
}

export function postOrder(data) {
  console.log("[ejecución] postOrder()", data)
  return new Promise((resolve, reject) => {
    axios.post(import.meta.env.VITE_ORDERS_URL, data)
      .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postOrder():", error);
        reject(error); 
      });
  });
}

export function postSendEmail(data) {
  console.log("[ejecución] postSendEmail()", data)
  return new Promise((resolve, reject) => {
    axios.post(import.meta.env.VITE_EMAILS_URL, data)
      .then((response) => {
        resolve(response); 
      })
      .catch((error) => {
        console.error("Error en postSendEmail():", error);
        reject(error); 
      });
  });
}


// export function postCategory(data) {
//   console.log("[ejecución] postCategory()", data)
//   return new Promise((resolve, reject) => {
//     axios.post(import.meta.env.VITE_CATEGORIES_URL, data)
//       .then((response) => {
//         resolve(response); 
//       })
//       .catch((error) => {
//         console.error("Error en postCategory():", error);
//         reject(error); 
//       });
//   });
// }



