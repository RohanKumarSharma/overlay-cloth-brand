// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { getMyOrders } from "@/services/orderApi";

// export default function OrdersPage() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const res = await getMyOrders();
//         setOrders(res.orders || []);
//       } catch (error) {
//         console.log(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();
//   }, []);

//   if (loading) {
//     return (
//       <main className="max-w-6xl mx-auto px-6 py-10">
//         <h1 className="text-3xl font-bold mb-8">My Orders</h1>

//         <p>Loading orders...</p>
//       </main>
//     );
//   }

//   if (orders.length === 0) {
//     return (
//       <main className="max-w-6xl mx-auto px-6 py-20 text-center">
//         <h1 className="text-3xl font-bold">No Orders Yet 📦</h1>

//         <p className="text-gray-500 mt-2">Your orders will appear here.</p>
//       </main>
//     );
//   }

//   return (
//     <main className="max-w-6xl mx-auto px-6 py-10">
//       <h1 className="text-4xl font-bold mb-10">My Orders</h1>

//       <div className="space-y-8">
//         {orders.map((order) => (
//           <div key={order._id} className="border rounded-2xl p-6 shadow-sm">
//             {/* Order Header */}
//             <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-6">
//               <div>
//                 <p className="font-semibold">Order ID</p>

//                 <p className="text-sm text-gray-500 break-all">{order._id}</p>

//                 <Link
//                   href={`/orders/${order._id}`}
//                   className="inline-block mt-3 bg-black text-white px-4 py-2 rounded-lg"
//                 >
//                   View Order
//                 </Link>

//                 <p className="text-sm text-gray-500 mt-1">
//                   {new Date(order.createdAt).toLocaleDateString()}
//                 </p>
//               </div>

//               <div className="md:text-right">
//                 <p className="font-semibold">Order Status</p>

//                 <span className="inline-block mt-1 px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
//                   {order.orderStatus}
//                 </span>
//               </div>
//             </div>

//             {/* Products */}
//             <div className="space-y-4">
//               {order.orderItems.map((item) => (
//                 <Link key={item._id} href={`/product/${item.product._id}`}>
//                   <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center border-t pt-4 hover:bg-gray-50 rounded-lg p-3">
//                     {/* Product Image */}
//                     <img
//                       src={item.product.images?.[0] || "/placeholder.png"}
//                       alt={item.product.name}
//                       className="w-24 h-24 object-cover rounded-lg"
//                     />

//                     {/* Product Info */}
//                     <div className="flex-1">
//                       <h2 className="font-semibold text-lg">
//                         {item.product.name}
//                       </h2>

//                       <p className="text-gray-600">Qty: {item.quantity}</p>

//                       <p className="text-gray-600">
//                         Size: {item.size || "N/A"}
//                       </p>

//                       <p className="text-gray-600">
//                         Color: {item.color || "N/A"}
//                       </p>
//                     </div>

//                     {/* Product Price */}
//                     <div className="sm:text-right">
//                       <p className="font-bold text-lg">₹{item.price}</p>

//                       <p className="text-sm text-gray-500">
//                         Qty: {item.quantity}
//                       </p>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>

//             {/* Payment + Total */}
//             <div className="border-t mt-6 pt-5">
//               <div className="flex justify-between mb-3">
//                 <span className="font-medium">Payment Method</span>

//                 <span className="font-semibold">{order.paymentMethod}</span>
//               </div>

//               <div className="flex justify-between mb-3">
//                 <span className="font-medium">Payment Status</span>

//                 {order.isPaid ? (
//                   <span className="text-green-600 font-semibold">✓ Paid</span>
//                 ) : (
//                   <span className="text-orange-500 font-semibold">Pending</span>
//                 )}
//               </div>

//               {order.paidAt && (
//                 <div className="flex justify-between mb-3">
//                   <span className="font-medium">Paid On</span>

//                   <span className="text-gray-600">
//                     {new Date(order.paidAt).toLocaleDateString()}
//                   </span>
//                 </div>
//               )}

//               <div className="flex justify-between border-t pt-4 mt-4">
//                 <span className="font-semibold text-lg">Total</span>

//                 <span className="font-bold text-2xl">₹{order.totalPrice}</span>
//               </div>
//             </div>

//             {/* Shipping Address */}
//             <div className="border-t mt-6 pt-5">
//               <h3 className="font-semibold text-lg mb-2">Shipping Address</h3>

//               <p>{order.shippingAddress.fullName}</p>

//               <p className="text-gray-600">{order.shippingAddress.phone}</p>

//               <p className="text-gray-600">{order.shippingAddress.address}</p>

//               <p className="text-gray-600">
//                 {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
//                 {order.shippingAddress.pincode}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </main>
//   );
// }






"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  ArrowRight,
  MapPin,
  CreditCard,
  CheckCircle2,
  Clock3,
  Truck,
  XCircle,
  Loader2,
  ShoppingBag,
} from "lucide-react";

import { getMyOrders } from "@/services/orderApi";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getMyOrders();

        setOrders(res.orders || []);
      } catch (error) {
        console.log("ORDERS ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // =========================
  // STATUS UI
  // =========================

  const getStatus = (status) => {
    switch (status) {
      case "Delivered":
        return {
          icon: CheckCircle2,
          text: "Delivered",
          className:
            "bg-green-50 text-green-700 border-green-100",
        };

      case "Shipped":
        return {
          icon: Truck,
          text: "Shipped",
          className:
            "bg-blue-50 text-blue-700 border-blue-100",
        };

      case "Confirmed":
        return {
          icon: CheckCircle2,
          text: "Confirmed",
          className:
            "bg-indigo-50 text-indigo-700 border-indigo-100",
        };

      case "Cancelled":
        return {
          icon: XCircle,
          text: "Cancelled",
          className:
            "bg-red-50 text-red-600 border-red-100",
        };

      default:
        return {
          icon: Clock3,
          text: status || "Pending",
          className:
            "bg-orange-50 text-orange-600 border-orange-100",
        };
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
            Loading your orders...
          </p>

        </div>

      </main>
    );
  }

  // =========================
  // EMPTY
  // =========================

  if (orders.length === 0) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-5">

        <div className="text-center max-w-md">

          <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center">
            <ShoppingBag size={30} />
          </div>

          <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-gray-400">
            OVERLAYS / ORDERS
          </p>

          <h1 className="mt-2 text-3xl sm:text-4xl font-black">
            No Orders Yet
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Your orders will appear here once you place
            your first order.
          </p>

          <Link
            href="/products"
            className="
              inline-flex
              items-center
              gap-2
              mt-7
              bg-black
              text-white
              px-7
              py-3.5
              rounded-full
              text-sm
              font-semibold
              hover:bg-gray-800
              transition
            "
          >
            Start Shopping

            <ArrowRight size={16} />
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">

      {/* =========================
          HEADER
      ========================= */}

      <section className="border-b border-gray-100">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-8">

          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-gray-400">
            OVERLAYS / ORDER HISTORY
          </p>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

            <div>

              <h1 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight">
                My Orders
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Track and manage your recent purchases.
              </p>

            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">

              <Package size={17} />

              <span>
                {orders.length}{" "}
                {orders.length === 1
                  ? "Order"
                  : "Orders"}
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          ORDERS
      ========================= */}

      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-8 md:py-10">

        <div className="space-y-6">

          {orders.map((order) => {

            const status = getStatus(
              order.orderStatus
            );

            const StatusIcon = status.icon;

            return (
              <article
                key={order._id}
                className="
                  border
                  border-gray-100
                  rounded-2xl
                  overflow-hidden
                  bg-white
                  hover:border-gray-200
                  hover:shadow-sm
                  transition
                "
              >

                {/* =========================
                    ORDER HEADER
                ========================= */}

                <div
                  className="
                    px-5
                    sm:px-6
                    py-5
                    border-b
                    border-gray-100
                    flex
                    flex-col
                    md:flex-row
                    md:items-center
                    md:justify-between
                    gap-4
                  "
                >

                  <div>

                    <p className="text-[10px] uppercase tracking-wider text-gray-400">
                      Order ID
                    </p>

                    <p className="mt-1 text-sm font-semibold font-mono">
                      #{order._id.slice(-10).toUpperCase()}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </p>

                  </div>


                  {/* STATUS */}

                  <div className="flex items-center justify-between md:justify-end gap-4">

                    <span
                      className={`
                        inline-flex
                        items-center
                        gap-1.5
                        px-3
                        py-1.5
                        rounded-full
                        border
                        text-xs
                        font-semibold
                        ${status.className}
                      `}
                    >
                      <StatusIcon size={14} />

                      {status.text}
                    </span>

                    <Link
                      href={`/orders/${order._id}`}
                      className="
                        inline-flex
                        items-center
                        gap-1.5
                        text-xs
                        sm:text-sm
                        font-semibold
                        hover:text-gray-500
                        transition
                      "
                    >
                      View Order

                      <ArrowRight size={14} />
                    </Link>

                  </div>

                </div>


                {/* =========================
                    PRODUCTS
                ========================= */}

                <div className="px-5 sm:px-6 py-5">

                  <div className="space-y-4">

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

                        <div
                          className="
                            w-20
                            h-24
                            sm:w-24
                            sm:h-28
                            rounded-xl
                            overflow-hidden
                            bg-gray-100
                            shrink-0
                          "
                        >

                          <img
                            src={
                              item.product?.images?.[0] ||
                              "/placeholder.png"
                            }
                            alt={
                              item.product?.name ||
                              "Product"
                            }
                            className="
                              w-full
                              h-full
                              object-cover
                            "
                          />

                        </div>


                        {/* INFO */}

                        <div className="flex-1 min-w-0">

                          <p className="text-[9px] uppercase tracking-[0.2em] text-gray-400">
                            {item.product?.subCategory ||
                              "Product"}
                          </p>

                          <h2
                            className="
                              mt-1
                              text-sm
                              sm:text-base
                              font-semibold
                              line-clamp-2
                            "
                          >
                            {item.product?.name ||
                              "Product unavailable"}
                          </h2>

                          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">

                            <span>
                              Qty: {item.quantity}
                            </span>

                            <span>
                              Size: {item.size || "N/A"}
                            </span>

                            <span>
                              Color:{" "}
                              {item.color || "N/A"}
                            </span>

                          </div>

                        </div>


                        {/* PRICE */}

                        <div className="text-right shrink-0">

                          <p className="text-sm sm:text-base font-bold">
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
                    BOTTOM INFO
                ========================= */}

                <div
                  className="
                    border-t
                    border-gray-100
                    px-5
                    sm:px-6
                    py-5
                  "
                >

                  <div className="grid sm:grid-cols-3 gap-5">

                    {/* PAYMENT */}

                    <div className="flex gap-3">

                      <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                        <CreditCard size={16} />
                      </div>

                      <div>

                        <p className="text-[10px] uppercase tracking-wider text-gray-400">
                          Payment
                        </p>

                        <p className="mt-1 text-sm font-semibold">
                          {order.paymentMethod}
                        </p>

                        <p className="text-xs mt-0.5">

                          {order.isPaid ? (
                            <span className="text-green-600">
                              ✓ Paid
                            </span>
                          ) : (
                            <span className="text-orange-500">
                              Payment Pending
                            </span>
                          )}

                        </p>

                      </div>

                    </div>


                    {/* SHIPPING */}

                    <div className="flex gap-3">

                      <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                        <MapPin size={16} />
                      </div>

                      <div className="min-w-0">

                        <p className="text-[10px] uppercase tracking-wider text-gray-400">
                          Delivering To
                        </p>

                        <p className="mt-1 text-sm font-semibold truncate">
                          {order.shippingAddress?.city},{" "}
                          {order.shippingAddress?.state}
                        </p>

                        <p className="text-xs text-gray-400 mt-0.5">
                          {order.shippingAddress?.pincode}
                        </p>

                      </div>

                    </div>


                    {/* TOTAL */}

                    <div className="sm:text-right">

                      <p className="text-[10px] uppercase tracking-wider text-gray-400">
                        Order Total
                      </p>

                      <p className="mt-1 text-2xl font-black">
                        ₹
                        {order.totalPrice?.toLocaleString(
                          "en-IN"
                        )}
                      </p>

                    </div>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

      </section>

    </main>
  );
}