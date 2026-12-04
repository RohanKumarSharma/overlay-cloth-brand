import api from "./api";

// Add Product
export const addToWishlist = async (productId) => {
  const res = await api.post("/wishlist/add", {
    productId,
  });

  return res.data;
};

// Get Wishlist
export const getWishlist = async () => {
  const res = await api.get("/wishlist");

  return res.data;
};

// Remove Product
export const removeFromWishlist = async (productId) => {
  const res = await api.delete(`/wishlist/${productId}`);

  return res.data;
};