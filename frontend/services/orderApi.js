import api from "./api";


// ==========================================
// Place COD Order
// ==========================================

export const placeOrder = async (orderData) => {
  const res = await api.post("/orders", orderData);

  return res.data;
};


// ==========================================
// Get My Orders
// ==========================================

export const getMyOrders = async () => {
  const res = await api.get("/orders/my-orders");

  return res.data;
};


// ==========================================
// Get Single Order
// ==========================================

export const getOrderById = async (orderId) => {
  const res = await api.get(`/orders/${orderId}`);

  return res.data;
};


// ==========================================
// Cancel Order
// ==========================================

export const cancelOrder = async (orderId) => {
  const res = await api.put(
    `/orders/${orderId}/cancel`
  );

  return res.data;
};


// Seller: Get Orders
export const getSellerOrders = async () => {
  const res = await api.get("/orders/seller/orders");
  return res.data;
};

// Seller: Update Order Status
export const updateSellerOrderStatus = async (orderId, orderStatus) => {
  const res = await api.put(
    `/orders/seller/orders/${orderId}/status`,
    {
      orderStatus,
    }
  );

  return res.data;
};