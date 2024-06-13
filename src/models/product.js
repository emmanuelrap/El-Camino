export function reviewModel(){
  return{
    "user": "",
    "comment": "",
    "rating": 0
  }
}

export function fileModel(){
  return {
    "fileType": "IMAGE",
    "format": "JPEG",
    "main": false,
    "path": "",
    "sequence": 0,
    "_location":""
  }
}

export function presentationModel(){
  return {
    "idPresentaBK": "",
    "barCode": "",
    "desPresenta": "",
    "main": false,
    "wholesaleQuantity": 0,
    "labels": [],
    "brand": "",
    "files": [],
    "status": "AVAILABLE",
    "salesQuantity": 0,
    "price": {
      "general": 0,
      "salePrice": 0,
      "wholesale": 0,
      "isOnSale": false
    },
    "stock": 1,
    "enable": true
  }
}

export function productModel(){
  return {
    "details" : {
      "name": "",
      "description": "",
      "rating": 0,
      "categories": [],
      "dimensions": {
        "height": "0 cm",
        "width": "0 cm",
        "depth": "0 cm"
      },
      "weight": "0 g",
      "material": "Material",
      "ageRating": ""
    },
    "presentations": [

    ],
    "info_ad": {
      "salesQuantity": 0,
      "reviews": [
      ]
    },
    "enable": true
  }
};

export function fastProductModel(){
  return {
    "details" : {
      "idProductBK": "",
    },
    "files": []
  }
}