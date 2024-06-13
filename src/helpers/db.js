import { updateUser } from "../api/updates";
import { addToLocalStorage, getFromLocalStorage } from "./localStorageHelper";

export function addToCart(user,product) { 
    //Actualizar shopping_cart del usuario en la BD
    let resp
    let newShoppingCart= [...user.shopping_cart]
    newShoppingCart.push(product)
   const  values={shopping_cart:newShoppingCart}
    try{
       resp =  updateUser(values,user._id) 

     //Actualizar shopping_cart de session.shopping_cart
       let updatedSession = getFromLocalStorage("session")
       updatedSession.shopping_cart.push(product)
       addToLocalStorage("session",updatedSession)
     
      
    }catch(e){
        console.log("Error en addToCart:",e)
        resp.data.sucess = false
        resp.data.error=e
    }
   return resp
}

export function removeFromCart(user, product) {
    //Actualizar shopping_cart del usuario en la BD
    let resp;
    let newShoppingCart = user.shopping_cart.filter(productCart => productCart._id != product._id);
    const values = { shopping_cart: newShoppingCart };

    try {
        resp = updateUser(values, user._id);
         //Actualizar shopping_cart de session.shopping_cart
    let updatedSession = getFromLocalStorage("session")
       updatedSession.shopping_cart = newShoppingCart
       addToLocalStorage("session",updatedSession)
    } catch (e) {
        console.log("Error en removeFromCart:", e);
        resp = { data: { success: false, error: e } };
    }
    return resp;
}

export function removeAllFromCart(id) {
    //Actualizar shopping_cart del usuario en la BD
    let resp;
    const values = { shopping_cart: [] };

    try {
        resp = updateUser(values, id);
         //Actualizar shopping_cart de session.shopping_cart
    let updatedSession = getFromLocalStorage("session")
       updatedSession.shopping_cart = []
       addToLocalStorage("session",updatedSession)
    } catch (e) {
        console.log("Error en removeFromCart:", e);
        resp = { data: { success: false, error: e } };
    }
    return resp;
}

