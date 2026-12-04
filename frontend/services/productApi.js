import api from "./api";


export const getProducts = async(params)=>{

const res = await api.get("/products",{
params
});

return res.data;

};



export const getSingleProduct = async(id)=>{

try{

const res = await api.get(`/products/${id}`);

return res.data;

}
catch(error){

console.log(
"PRODUCT API ERROR:",
error.response?.data || error.message
);

throw error;

}

};