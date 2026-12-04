import api from "./api";

// ✅ Add to Cart
export const addToCart = async (product) => {
  const res = await api.post("/cart/add", product);
  return res.data;
};

// ✅ Get Cart
export const getCart = async () => {
  const res = await api.get("/cart");
  return res.data;
};

// ✅ Update Quantity
export const updateCart = async (itemId, quantity) => {
  const res = await api.put(`/cart/item/${itemId}`, {
    quantity,
  });
  return res.data;
};

// ✅ Remove Item
export const removeItem = async (itemId) => {
  const res = await api.delete(`/cart/item/${itemId}`);
  return res.data;
};

// ✅ Clear Cart
export const clearCart = async () => {
  const res = await api.delete("/cart/clear");
  return res.data;
};