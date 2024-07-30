import axios from 'axios';

export const deleteUser = async (id) => {
    try {
        const response = await axios.delete(import.meta.env.VITE_USERS_URL+"/"+id, {
            headers: {
                'Content-Type': 'application/json'
            },
            data: {
                id: id 
            }
        });
    return response
 
    } catch (error) {
      console.log("Error en deleteUser()",error)
       return false
    }
};


export const deleteEvent = async (id) => {
    console.log("idid",id)
    try {
        const response = await axios.delete(`${import.meta.env.VITE_EVENTS_URL}/${id}`, {
            headers: {
                'Content-Type': 'application/json'
            },
            data: {
                id: id 
            }
        });
    return response
 
    } catch (error) {
      console.log("Error en deletEvent()",error)
       return false
    }
};

export const deleteProduct= async (id) => {
    try {
         const response = await axios.delete(`${import.meta.env.VITE_PRODUCTS_URL}/${id}`, {
            headers: {
                'Content-Type': 'application/json'
            },
            data: {
                id: id 
            }
        });
    return response
 
    } catch (error) {
      console.log("Error en deleteProduct()",error)
       return false
    }
};

export const deleteBarbershop = async (id) => {
    console.log("id",id)
    try {
        const response = await axios.delete(`${import.meta.env.VITE_BARBERSHOPS_URL}/${id}`, {
            headers: {
                'Content-Type': 'application/json'
            },
        });
    return response
 
    } catch (error) {
      console.log("Error en deleteBarbershop()",error)
       return false
    }
};

export const deletePost = async (id) => {
    try {
        const response = await axios.delete(`${import.meta.env.VITE_POSTS_URL}/${id}`, {
            headers: {
                'Content-Type': 'application/json'
            },
            data: {
                id: id 
            }
        });
    return response
 
    } catch (error) {
      console.log("Error en deletePost()",error)
       return false
    }
};




