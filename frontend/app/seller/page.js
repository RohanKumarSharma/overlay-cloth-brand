"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSellerOrders } from "@/services/orderApi";
import api from "@/services/api";

export default function SellerDashboard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [productLoading, setProductLoading] = useState(true);

  // ==========================================
  // Fetch Seller Orders
  // ==========================================

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getSellerOrders();

        setOrders(res.orders || []);
      } catch (error) {
        console.log("Seller Orders Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // ==========================================
  // Fetch Seller Products
  // ==========================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products/seller/my-products");

        console.log("Seller Products:", res.data);

        setProducts(res.data.products || []);
      } catch (error) {
        console.log("Seller Products Error:", error);
      } finally {
        setProductLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ==========================================
  // Statistics
  // ==========================================

  const totalOrders = orders.length;

  const totalProducts = products.length;

  const activeProducts = products.filter((product) => product.isActive).length;

  const pendingOrders = orders.filter(
    (order) =>
      order.orderStatus === "Pending" || order.orderStatus === "Confirmed",
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.orderStatus === "Shipped",
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "Delivered",
  ).length;

  const cancelledOrders = orders.filter(
    (order) => order.orderStatus === "Cancelled",
  ).length;

  const totalRevenue = orders
    .filter((order) => order.isPaid && order.orderStatus !== "Cancelled")
    .reduce((total, order) => total + Number(order.totalPrice || 0), 0);

  // ==========================================
  // Loading
  // ==========================================

  if (loading || productLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="text-3xl mb-3">📊</div>

          <p className="text-gray-600">Loading seller dashboard...</p>
        </div>
      </div>
    );
  }

  // ==========================================
  // Dashboard
  // ==========================================

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* =====================================
            HEADER
        ====================================== */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-10">
          <div>
            <p className="text-sm text-gray-500 font-medium">Seller Panel</p>

            <h1 className="text-3xl md:text-4xl font-bold mt-1">
              Welcome back 👋
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your store, products and customer orders.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/seller/products/create"
              className="bg-black text-white px-5 py-3 rounded-xl font-medium hover:bg-gray-800 transition"
            >
              + Add Product
            </Link>

            <Link
              href="/seller/orders"
              className="bg-white border px-5 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
            >
              View Orders →
            </Link>
          </div>
        </div>

        {/* =====================================
            STATS
        ====================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {/* Products */}

          <div className="bg-white border rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500">Total Products</p>

                <h2 className="text-3xl font-bold mt-2">{totalProducts}</h2>
              </div>

              <div className="text-2xl">🛍️</div>
            </div>

            <p className="text-sm text-green-600 mt-3">
              {activeProducts} active products
            </p>
          </div>

          {/* Orders */}

          <div className="bg-white border rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500">Total Orders</p>

                <h2 className="text-3xl font-bold mt-2">{totalOrders}</h2>
              </div>

              <div className="text-2xl">📦</div>
            </div>

            <p className="text-sm text-blue-600 mt-3">
              {deliveredOrders} delivered
            </p>
          </div>

          {/* Revenue */}

          <div className="bg-white border rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500">Total Revenue</p>

                <h2 className="text-3xl font-bold mt-2">
                  ₹{totalRevenue.toLocaleString("en-IN")}
                </h2>
              </div>

              <div className="text-2xl">💰</div>
            </div>

            <p className="text-sm text-green-600 mt-3">From paid orders</p>
          </div>

          {/* Pending */}

          <div className="bg-white border rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500">Pending Orders</p>

                <h2 className="text-3xl font-bold mt-2">{pendingOrders}</h2>
              </div>

              <div className="text-2xl">⏳</div>
            </div>

            <p className="text-sm text-yellow-600 mt-3">Needs attention</p>
          </div>
        </div>

        {/* =====================================
            ORDER SUMMARY
        ====================================== */}

        <div className="mt-8">
          <h2 className="text-xl font-bold mb-5">Order Overview</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white border rounded-2xl p-5">
              <p className="text-sm text-gray-500">Pending</p>

              <p className="text-2xl font-bold mt-2">{pendingOrders}</p>
            </div>

            <div className="bg-white border rounded-2xl p-5">
              <p className="text-sm text-gray-500">Shipped</p>

              <p className="text-2xl font-bold mt-2">{shippedOrders}</p>
            </div>

            <div className="bg-white border rounded-2xl p-5">
              <p className="text-sm text-gray-500">Delivered</p>

              <p className="text-2xl font-bold mt-2">{deliveredOrders}</p>
            </div>

            <div className="bg-white border rounded-2xl p-5">
              <p className="text-sm text-gray-500">Cancelled</p>

              <p className="text-2xl font-bold mt-2">{cancelledOrders}</p>
            </div>
          </div>
        </div>

        {/* =====================================
            QUICK ACTIONS
        ====================================== */}

        <div className="mt-10">
          <h2 className="text-xl font-bold mb-5">Quick Actions</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              href="/seller/orders"
              className="bg-black text-white rounded-2xl p-6 hover:scale-[1.02] transition"
            >
              <h3 className="text-xl font-semibold">📦 Manage Orders</h3>

              <p className="text-gray-300 mt-2">
                View and update customer orders.
              </p>
            </Link>

            <Link
              href="/seller/products"
              className="bg-white border rounded-2xl p-6 hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold">🛍️ My Products</h3>

              <p className="text-gray-500 mt-2">
                Add, edit and manage your products.
              </p>
            </Link>

            <Link
              href="/"
              className="bg-white border rounded-2xl p-6 hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold">🏪 View Store</h3>

              <p className="text-gray-500 mt-2">
                Visit your customer storefront.
              </p>
            </Link>
          </div>
        </div>

        {/* =====================================
            RECENT ORDERS
        ====================================== */}

        <div className="mt-10">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold">Recent Orders</h2>

            <Link
              href="/seller/orders"
              className="text-sm font-medium underline"
            >
              View all
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="bg-white border rounded-2xl p-10 text-center">
              <div className="text-4xl mb-3">📦</div>

              <p className="text-gray-500">No orders yet.</p>
            </div>
          ) : (
            <div className="bg-white border rounded-2xl overflow-hidden">
              {orders.slice(0, 5).map((order) => (
                <Link
                  href={`/orders/${order._id}`}
                  key={order._id}
                  className="block"
                >
                  <div className="p-5 border-b last:border-b-0 hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <p className="font-semibold">#{order._id.slice(-8)}</p>

                        <p className="text-sm text-gray-500 mt-1">
                          {order.shippingAddress?.fullName || "Customer"}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <p className="font-semibold">
                          ₹
                          {Number(order.totalPrice || 0).toLocaleString(
                            "en-IN",
                          )}
                        </p>

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            order.orderStatus === "Delivered"
                              ? "bg-green-100 text-green-700"
                              : order.orderStatus === "Shipped"
                                ? "bg-blue-100 text-blue-700"
                                : order.orderStatus === "Cancelled"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {order.orderStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* =====================================
            RECENT PRODUCTS
        ====================================== */}

        <div className="mt-10 pb-10">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold">Recent Products</h2>

            <Link
              href="/seller/products"
              className="text-sm font-medium underline"
            >
              View all
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="bg-white border rounded-2xl p-10 text-center">
              <div className="text-4xl mb-3">🛍️</div>

              <p className="text-gray-500">No products yet.</p>

              <Link
                href="/seller/products/create"
                className="inline-block bg-black text-white px-5 py-2 rounded-lg mt-4"
              >
                Add Product
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.slice(0, 6).map((product) => (
                <div
                  key={product._id}
                  className="bg-white border rounded-2xl overflow-hidden hover:shadow-md transition"
                >
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    className="w-full h-52 object-cover"
                  />

                  <div className="p-5">
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <h3 className="font-semibold line-clamp-1">
                          {product.name}
                        </h3>

                        <p className="text-sm text-gray-500 capitalize mt-1">
                          {product.category} · {product.subCategory}
                        </p>
                      </div>

                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          product.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {product.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <p className="text-xl font-bold">
                        ₹{Number(product.price || 0).toLocaleString("en-IN")}
                      </p>

                      <p className="text-sm text-gray-500">
                        Stock: {product.stockCount}
                      </p>
                    </div>

                    <Link
                      href="/seller/products"
                      className="block text-center border border-black rounded-lg py-2 mt-4 text-sm font-medium hover:bg-black hover:text-white transition"
                    >
                      Manage Product
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
