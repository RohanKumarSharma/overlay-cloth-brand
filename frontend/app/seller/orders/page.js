"use client";

import { useEffect, useState } from "react";
import {
  getSellerOrders,
  updateSellerOrderStatus,
} from "@/services/orderApi";

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Seller orders fetch
  const fetchOrders = async () => {
    try {
      const res = await getSellerOrders();

      console.log("Seller Orders:", res);

      setOrders(res.orders || []);
    } catch (error) {
      console.log("Seller Orders Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Status update
  const handleStatusChange = async (orderId, status) => {
    try {
      const res = await updateSellerOrderStatus(
        orderId,
        status
      );

      console.log("Status Update:", res);

      if (res.success) {
        alert("Order status updated");

        // Orders dobara fetch
        fetchOrders();
      }
    } catch (error) {
      console.log("Status Update Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to update order status"
      );
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading orders...
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">
        Seller Orders
      </h1>

      {orders.length === 0 ? (
        <div className="border rounded-xl p-10 text-center">
          <p className="text-gray-500">
            No orders found
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="border rounded-xl p-6 shadow-sm"
            >
              {/* Order Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="font-semibold">
                    Order ID
                  </p>

                  <p className="text-sm text-gray-500">
                    {order._id}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-semibold mb-2">
                    Status
                  </p>

                  <select
                    value={order.orderStatus}
                    onChange={(e) =>
                      handleStatusChange(
                        order._id,
                        e.target.value
                      )
                    }
                    className="border rounded-lg px-3 py-2"
                  >
                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Confirmed">
                      Confirmed
                    </option>

                    <option value="Shipped">
                      Shipped
                    </option>

                    <option value="Delivered">
                      Delivered
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>
                  </select>
                </div>
              </div>

              {/* Customer */}
              <div className="border-t pt-4 mb-5">
                <h2 className="font-semibold mb-2">
                  Customer
                </h2>

                <p>
                  Name:{" "}
                  {order.shippingAddress?.fullName}
                </p>

                <p>
                  Phone:{" "}
                  {order.shippingAddress?.phone}
                </p>

                <p>
                  Address:{" "}
                  {order.shippingAddress?.address},{" "}
                  {order.shippingAddress?.city},{" "}
                  {order.shippingAddress?.state} -{" "}
                  {order.shippingAddress?.pincode}
                </p>
              </div>

              {/* Products */}
              <div className="space-y-4">
                {order.orderItems.map((item) => (
                  <div
                    key={item._id}
                    className="flex gap-4 border-t pt-4"
                  >
                    <img
                      src={item.product?.images?.[0]}
                      alt={item.product?.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold">
                        {item.product?.name}
                      </h3>

                      <p className="text-gray-600">
                        Quantity: {item.quantity}
                      </p>

                      <p className="text-gray-600">
                        Size: {item.size}
                      </p>

                      <p className="text-gray-600">
                        Color: {item.color}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-bold">
                        ₹{item.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Payment + Total */}
              <div className="border-t mt-6 pt-5 flex justify-between">
                <div>
                  <p>
                    Payment:{" "}
                    <strong>
                      {order.paymentMethod}
                    </strong>
                  </p>

                  <p>
                    Paid:{" "}
                    <strong>
                      {order.isPaid ? "Yes" : "No"}
                    </strong>
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-gray-500">
                    Total
                  </p>

                  <p className="text-2xl font-bold">
                    ₹{order.totalPrice}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}