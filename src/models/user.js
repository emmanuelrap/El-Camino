export function userModel(){
  let model={
    role: "",
    email: "",
    password: "",

    personal_data: {
      name: "",
      telephone: "",
      birth_date: "",
      address: "",
      city: "",
      state: "",
      country: "",
      postal_code: "",
      perfilImage: "",
    },

    products_purchases: [],
    products_preferences: [],
    products_history: []
  }
  return model
};
