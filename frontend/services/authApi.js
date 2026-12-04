import api from "./api";

export const sellerLogin = async (data) => {
  const res = await api.post("/auth/seller/login", data);
  return res.data;
};

export const sellerRegister = async (data) => {
  const res = await api.post("/auth/seller/register", data);
  return res.data;
};