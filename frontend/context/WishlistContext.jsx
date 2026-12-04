"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "@/services/wishlistApi";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  // ==========================================
  // GET WISHLIST
  // ==========================================

  const fetchWishlist = async () => {
    try {
      setLoading(true);

      const res = await getWishlist();

      setWishlist(res.wishlist?.products || []);
    } catch (err) {
      // User login nahi hai to 401 normal hai
      if (err.response?.status === 401) {
        setWishlist([]);
        return;
      }

      console.log("Wishlist Error:", err);
      setWishlist([]);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ADD TO WISHLIST
  // ==========================================

  const add = async (productId) => {
    try {
      await addToWishlist(productId);

      const res = await getWishlist();

      setWishlist(res.wishlist?.products || []);
    } catch (err) {
      console.log("Add Wishlist Error:", err);
    }
  };

  // ==========================================
  // REMOVE FROM WISHLIST
  // ==========================================

  const remove = async (productId) => {
    try {
      await removeFromWishlist(productId);

      const res = await getWishlist();

      setWishlist(res.wishlist?.products || []);
    } catch (err) {
      console.log("Remove Wishlist Error:", err);
    }
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loading,
        add,
        remove,
        fetchWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () =>
  useContext(WishlistContext);