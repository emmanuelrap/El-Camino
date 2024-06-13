export function orderModel(){
   const now = new Date().toISOString();
   const tomorrow = new Date(now);
tomorrow.setDate(tomorrow.getDate() + 1);
const tomorrowISO = tomorrow.toISOString();
  let model ={
    idOrder: "",
    client_data: {
      name: "",
      email: "",
      address: "",
      telephone: "",
      image: "",
      city: "",
      postalCode: ""
    },
    products: [
      {
        product_id: "",
        name: "",
        quantity: 0,
        price: 0.0,
        image: ""
      }
    ],
    details: {
      dateReg: now,
      dateDelivery: tomorrowISO,
      dateDelivered: "",
      total_price: 0.0,
      shipping: "",
        shippingCost: 0,
      status: "EN PREPARACIÓN"
    }
  };

  return model
};
