"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  CreditCard,
  MapPin,
  Package,
  Truck,
  XCircle,
  Loader2,
  ShieldCheck,
} from "lucide-react";

import {
  getOrderById,
  cancelOrder,
} from "@/services/orderApi";

export default function OrderDetailsPage() {
  const params = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  // =========================
  // FETCH ORDER
  // =========================

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getOrderById(params.id);

        setOrder(res.order);
      } catch (error) {
        console.log("ORDER ERROR:", error);

        alert(
          error?.response?.data?.message ||
            "Failed to load order"
        );
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchOrder();
    }
  }, [params.id]);

  // =========================
  // CANCEL ORDER
  // =========================

  const handleCancelOrder = async () => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    try {
      setCancelling(true);

      const res = await cancelOrder(order._id);

      setOrder(res.order);

      alert(
        res.message ||
          "Order cancelled successfully"
      );
    } catch (error) {
      console.log("CANCEL ERROR:", error);

      alert(
        error?.response?.data?.message ||
          "Failed to cancel order"
      );
    } finally {
      setCancelling(false);
    }
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2
            size={28}
            className="animate-spin"
          />

          <p className="text-sm text-gray-500">
            Loading order details...
          </p>
        </div>
      </main>
    );
  }

  // =========================
  // NOT FOUND
  // =========================

  if (!order) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-5">
        <div className="text-center">

          <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center">
            <Package size={30} />
          </div>

          <h1 className="mt-6 text-3xl font-black">
            Order Not Found
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            We couldn't find the order you're looking for.
          </p>

          <Link
            href="/orders"
            className="
              inline-flex
              items-center
              gap-2
              mt-6
              bg-black
              text-white
              px-6
              py-3
              rounded-full
              text-sm
              font-semibold
            "
          >
            <ArrowLeft size={16} />
            Back to Orders
          </Link>

        </div>
      </main>
    );
  }

  // =========================
  // TRACKING
  // =========================

  const statuses = [
    {
      name: "Pending",
      icon: Clock3,
    },
    {
      name: "Confirmed",
      icon: CheckCircle2,
    },
    {
      name: "Shipped",
      icon: Truck,
    },
    {
      name: "Delivered",
      icon: Package,
    },
  ];

  const currentIndex =
    statuses.findIndex(
      (item) => item.name === order.orderStatus
    );

  const isCancelled =
    order.orderStatus === "Cancelled";

  return (
    <main className="min-h-screen bg-white">

      {/* =========================
          HEADER
      ========================= */}

      <section className="border-b border-gray-100">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-7">

          <Link
            href="/orders"
            className="
              inline-flex
              items-center
              gap-2
              text-xs
              sm:text-sm
              text-gray-500
              hover:text-black
              transition
            "
          >
            <ArrowLeft size={15} />

            Back to Orders
          </Link>

          <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-5">

            <div>

              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400">
                OVERLAYS / ORDER DETAILS
              </p>

              <h1 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight">
                Order Details
              </h1>

              <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-gray-400">

                <span className="font-mono">
                  #{order._id.slice(-10).toUpperCase()}
                </span>

                <span className="hidden sm:block">
                  •
                </span>

                <span>
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>

              </div>

            </div>

            {/* STATUS */}

            <div>
              {isCancelled ? (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-100 bg-red-50 text-red-600 text-xs font-semibold">
                  <XCircle size={15} />
                  Cancelled
                </span>
              ) : order.orderStatus === "Delivered" ? (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-100 bg-green-50 text-green-700 text-xs font-semibold">
                  <CheckCircle2 size={15} />
                  Delivered
                </span>
              ) : order.orderStatus === "Shipped" ? (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-100 bg-blue-50 text-blue-700 text-xs font-semibold">
                  <Truck size={15} />
                  Shipped
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-gray-700 text-xs font-semibold">
                  <Clock3 size={15} />
                  {order.orderStatus}
                </span>
              )}
            </div>

          </div>

        </div>

      </section>


      {/* =========================
          CONTENT
      ========================= */}

      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-8 md:py-10">

        <div className="grid lg:grid-cols-[1fr_360px] gap-7 lg:gap-10">

          {/* =========================
              LEFT
          ========================= */}

          <div className="space-y-6">

            {/* =========================
                TRACKING
            ========================= */}

            {!isCancelled ? (
              <div className="border border-gray-100 rounded-2xl p-5 sm:p-7">

                <div className="flex items-center gap-3 mb-8">

                  <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                    <Truck size={18} />
                  </div>

                  <div>

                    <p className="text-[10px] uppercase tracking-widest text-gray-400">
                      Order Progress
                    </p>

                    <h2 className="text-lg sm:text-xl font-bold">
                      Track Your Order
                    </h2>

                  </div>

                </div>


                {/* DESKTOP TRACKING */}

                <div className="hidden sm:flex items-start">

                  {statuses.map((status, index) => {

                    const completed =
                      index <= currentIndex;

                    const Icon = status.icon;

                    return (
                      <div
                        key={status.name}
                        className="flex-1 relative"
                      >

                        {index !==
                          statuses.length - 1 && (
                          <div
                            className={`
                              absolute
                              top-5
                              left-1/2
                              w-full
                              h-px
                              ${
                                index <
                                currentIndex
                                  ? "bg-black"
                                  : "bg-gray-200"
                              }
                            `}
                          />
                        )}

                        <div className="relative z-10 flex flex-col items-center">

                          <div
                            className={`
                              w-10
                              h-10
                              rounded-full
                              flex
                              items-center
                              justify-center
                              border
                              ${
                                completed
                                  ? "bg-black text-white border-black"
                                  : "bg-white text-gray-400 border-gray-200"
                              }
                            `}
                          >
                            {completed ? (
                              <Check size={17} />
                            ) : (
                              <Icon size={16} />
                            )}
                          </div>

                          <p
                            className={`
                              mt-3
                              text-xs
                              font-semibold
                              ${
                                completed
                                  ? "text-black"
                                  : "text-gray-400"
                              }
                            `}
                          >
                            {status.name}
                          </p>

                        </div>

                      </div>
                    );
                  })}

                </div>


                {/* MOBILE TRACKING */}

                <div className="sm:hidden space-y-4">

                  {statuses.map((status, index) => {

                    const completed =
                      index <= currentIndex;

                    const Icon = status.icon;

                    return (
                      <div
                        key={status.name}
                        className="flex items-center gap-3"
                      >

                        <div
                          className={`
                            w-9
                            h-9
                            rounded-full
                            flex
                            items-center
                            justify-center
                            shrink-0
                            ${
                              completed
                                ? "bg-black text-white"
                                : "bg-gray-100 text-gray-400"
                            }
                          `}
                        >
                          {completed ? (
                            <Check size={15} />
                          ) : (
                            <Icon size={15} />
                          )}
                        </div>

                        <div>

                          <p
                            className={`
                              text-sm
                              font-semibold
                              ${
                                completed
                                  ? "text-black"
                                  : "text-gray-400"
                              }
                            `}
                          >
                            {status.name}
                          </p>

                          {index ===
                            currentIndex && (
                            <p className="text-[11px] text-gray-400 mt-0.5">
                              Current status
                            </p>
                          )}

                        </div>

                      </div>
                    );
                  })}

                </div>

              </div>
            ) : (
              <div className="border border-red-100 bg-red-50 rounded-2xl p-6 sm:p-7">

                <div className="flex items-start gap-4">

                  <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0">
                    <XCircle
                      size={21}
                      className="text-red-500"
                    />
                  </div>

                  <div>

                    <h2 className="text-lg font-bold text-red-700">
                      Order Cancelled
                    </h2>

                    <p className="text-sm text-red-600 mt-1">
                      This order has been cancelled successfully.
                    </p>

                  </div>

                </div>

              </div>
            )}


            {/* =========================
                ORDER ITEMS
            ========================= */}

            <div className="border border-gray-100 rounded-2xl p-5 sm:p-7">

              <div className="flex items-center justify-between mb-6">

                <div>

                  <p className="text-[10px] uppercase tracking-widest text-gray-400">
                    Your Purchase
                  </p>

                  <h2 className="text-xl font-bold mt-1">
                    Ordered Items
                  </h2>

                </div>

                <span className="text-xs text-gray-400">
                  {order.orderItems.length}{" "}
                  {order.orderItems.length === 1
                    ? "item"
                    : "items"}
                </span>

              </div>


              <div className="space-y-5">

                {order.orderItems.map((item) => (

                  <Link
                    key={item._id}
                    href={`/product/${item.product?._id}`}
                    className="
                      flex
                      gap-4
                      p-2
                      -m-2
                      rounded-xl
                      hover:bg-gray-50
                      transition
                    "
                  >

                    {/* IMAGE */}

                    <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl overflow-hidden bg-gray-100 shrink-0">

                      <img
                        src={
                          item.product?.images?.[0] ||
                          "/placeholder.png"
                        }
                        alt={
                          item.product?.name ||
                          "Product"
                        }
                        className="w-full h-full object-cover"
                      />

                    </div>


                    {/* INFO */}

                    <div className="flex-1 min-w-0">

                      <p className="text-[9px] uppercase tracking-[0.2em] text-gray-400">
                        {item.product?.subCategory ||
                          "Product"}
                      </p>

                      <h3 className="mt-1 text-sm sm:text-base font-semibold line-clamp-2">
                        {item.product?.name ||
                          "Product unavailable"}
                      </h3>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">

                        <span>
                          Qty: {item.quantity}
                        </span>

                        <span>
                          Size: {item.size || "N/A"}
                        </span>

                        <span>
                          Color: {item.color || "N/A"}
                        </span>

                      </div>

                    </div>


                    {/* PRICE */}

                    <div className="text-right shrink-0">

                      <p className="font-bold text-sm sm:text-base">
                        ₹
                        {item.price?.toLocaleString(
                          "en-IN"
                        )}
                      </p>

                      <p className="text-[10px] text-gray-400 mt-1">
                        × {item.quantity}
                      </p>

                    </div>

                  </Link>

                ))}

              </div>

            </div>


            {/* =========================
                SHIPPING
            ========================= */}

            <div className="border border-gray-100 rounded-2xl p-5 sm:p-7">

              <div className="flex items-center gap-3 mb-5">

                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                  <MapPin size={18} />
                </div>

                <div>

                  <p className="text-[10px] uppercase tracking-widest text-gray-400">
                    Delivery
                  </p>

                  <h2 className="text-lg font-bold">
                    Shipping Address
                  </h2>

                </div>

              </div>

              <div className="bg-gray-50 rounded-xl p-4">

                <p className="font-semibold">
                  {order.shippingAddress?.fullName}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  {order.shippingAddress?.phone}
                </p>

                <p className="text-sm text-gray-600 mt-3 leading-6">
                  {order.shippingAddress?.address}
                  <br />

                  {order.shippingAddress?.city},{" "}
                  {order.shippingAddress?.state}{" "}
                  -{" "}
                  {order.shippingAddress?.pincode}
                </p>

              </div>

            </div>

          </div>


          {/* =========================
              RIGHT SIDEBAR
          ========================= */}

          <aside>

            <div className="lg:sticky lg:top-24 space-y-5">

              {/* PAYMENT */}

              <div className="border border-gray-100 rounded-2xl p-5 sm:p-6">

                <div className="flex items-center gap-3 mb-6">

                  <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                    <CreditCard size={18} />
                  </div>

                  <div>

                    <p className="text-[10px] uppercase tracking-widest text-gray-400">
                      Payment
                    </p>

                    <h2 className="text-lg font-bold">
                      Payment Details
                    </h2>

                  </div>

                </div>


                <div className="space-y-4 text-sm">

                  <div className="flex justify-between gap-4">

                    <span className="text-gray-500">
                      Method
                    </span>

                    <span className="font-semibold text-right">
                      {order.paymentMethod}
                    </span>

                  </div>


                  <div className="flex justify-between gap-4">

                    <span className="text-gray-500">
                      Status
                    </span>

                    {order.isPaid ? (
                      <span className="inline-flex items-center gap-1 text-green-600 font-semibold">
                        <CheckCircle2 size={14} />
                        Paid
                      </span>
                    ) : (
                      <span className="text-orange-500 font-semibold">
                        Pending
                      </span>
                    )}

                  </div>


                  {order.paidAt && (
                    <div className="flex justify-between gap-4">

                      <span className="text-gray-500">
                        Paid On
                      </span>

                      <span className="text-gray-600 text-right">
                        {new Date(
                          order.paidAt
                        ).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </span>

                    </div>
                  )}

                </div>


                <div className="border-t border-gray-100 my-5" />


                <div className="flex justify-between items-center">

                  <span className="font-semibold">
                    Total
                  </span>

                  <span className="text-2xl font-black">
                    ₹
                    {order.totalPrice?.toLocaleString(
                      "en-IN"
                    )}
                  </span>

                </div>

              </div>


              {/* SECURITY */}

              <div className="rounded-2xl bg-gray-50 p-5">

                <div className="flex items-start gap-3">

                  <ShieldCheck
                    size={19}
                    className="shrink-0 mt-0.5"
                  />

                  <div>

                    <p className="text-sm font-semibold">
                      Secure Order
                    </p>

                    <p className="text-xs text-gray-500 mt-1 leading-5">
                      Your order and payment information
                      are protected.
                    </p>

                  </div>

                </div>

              </div>


              {/* CANCEL */}

              {(order.orderStatus === "Pending" ||
                order.orderStatus === "Confirmed") && (

                <button
                  onClick={handleCancelOrder}
                  disabled={cancelling}
                  className="
                    w-full
                    h-12
                    rounded-full
                    border
                    border-red-200
                    text-red-600
                    text-sm
                    font-semibold
                    flex
                    items-center
                    justify-center
                    gap-2
                    hover:bg-red-50
                    disabled:opacity-50
                    transition
                  "
                >

                  {cancelling ? (
                    <>
                      <Loader2
                        size={17}
                        className="animate-spin"
                      />

                      Cancelling...
                    </>
                  ) : (
                    <>
                      <XCircle size={17} />

                      Cancel Order
                    </>
                  )}

                </button>

              )}


              {/* BACK */}

              <Link
                href="/orders"
                className="
                  w-full
                  h-12
                  rounded-full
                  border
                  border-gray-200
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-sm
                  font-semibold
                  hover:border-black
                  transition
                "
              >
                All Orders

                <ArrowRight size={16} />
              </Link>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}