// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import { useRouter } from "next/navigation";

// import { getCart, updateCart, removeItem, clearCart } from "@/services/cartApi";

// export default function CartPage() {
//   const router = useRouter();

//   const [cart, setCart] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const fetchCart = async () => {
//     try {
//       const data = await getCart();
//       setCart(data.cart);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   const handleQuantity = async (itemId, quantity) => {
//     if (quantity < 1) return;

//     await updateCart(itemId, quantity);
//     fetchCart();
//   };

//   const handleRemove = async (itemId) => {
//     await removeItem(itemId);
//     fetchCart();
//   };

//   const handleClear = async () => {
//     await clearCart();
//     fetchCart();
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-96 text-xl">
//         Loading...
//       </div>
//     );
//   }

//   if (!cart || cart.items.length === 0) {
//     return (
//       <div className="text-center py-20">
//         <h1 className="text-3xl font-bold">Your Cart is Empty 🛒</h1>
//       </div>
//     );
//   }

//   return (
//     <main className="max-w-6xl mx-auto px-6 py-10">
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-3xl font-bold">Shopping Cart</h1>

//         <button
//           onClick={handleClear}
//           className="bg-red-500 text-white px-5 py-2 rounded-lg"
//         >
//           Clear Cart
//         </button>
//       </div>

//       <div className="space-y-6">
//         {cart.items.map((item) => (
//           <div
//             key={item._id}
//             className="border rounded-xl p-5 flex gap-5 items-center"
//           >
//             <Image
//               src={item.product.images?.[0] || "/placeholder.png"}
//               alt={item.product.name}
//               width={120}
//               height={120}
//               className="rounded-lg object-cover"
//             />

//             <div className="flex-1">
//               <h2 className="text-xl font-semibold">{item.product.name}</h2>

//               <p>₹{item.product.price}</p>

//               <p>Size : {item.size}</p>

//               <p>Color : {item.color}</p>

//               <div className="flex gap-3 mt-4">
//                 <button
//                   onClick={() => handleQuantity(item._id, item.quantity - 1)}
//                   className="border px-3 rounded"
//                 >
//                   -
//                 </button>

//                 <span>{item.quantity}</span>

//                 <button
//                   onClick={() => handleQuantity(item._id, item.quantity + 1)}
//                   className="border px-3 rounded"
//                 >
//                   +
//                 </button>
//               </div>
//             </div>

//             <button
//               onClick={() => handleRemove(item._id)}
//               className="bg-black text-white px-5 py-2 rounded-lg"
//             >
//               Remove
//             </button>
//           </div>
//         ))}
//       </div>

//       <div className="mt-10 flex justify-end">
//         <div className="border rounded-xl p-6 w-80">
//           <h2 className="text-2xl font-bold">Total : ₹{cart.totalPrice}</h2>

//           <button
//             onClick={() => router.push("/checkout")}
//             className="bg-black text-white w-full py-3 rounded-lg mt-5"
//           >
//             Proceed To Checkout
//           </button>
//         </div>
//       </div>
//     </main>
//   );
// }






"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Loader2,
} from "lucide-react";

import {
  getCart,
  updateCart,
  removeItem,
  clearCart,
} from "@/services/cartApi";

export default function CartPage() {
  const router = useRouter();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingItem, setUpdatingItem] = useState(null);
  const [clearing, setClearing] = useState(false);

  // =========================
  // FETCH CART
  // =========================

  const fetchCart = async () => {
    try {
      const data = await getCart();
      setCart(data.cart);
    } catch (err) {
      console.log("CART ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // =========================
  // QUANTITY
  // =========================

  const handleQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;

    try {
      setUpdatingItem(itemId);

      await updateCart(itemId, quantity);

      await fetchCart();
    } catch (error) {
      console.log("UPDATE CART ERROR:", error);
    } finally {
      setUpdatingItem(null);
    }
  };

  // =========================
  // REMOVE
  // =========================

  const handleRemove = async (itemId) => {
    try {
      setUpdatingItem(itemId);

      await removeItem(itemId);

      await fetchCart();
    } catch (error) {
      console.log("REMOVE CART ERROR:", error);
    } finally {
      setUpdatingItem(null);
    }
  };

  // =========================
  // CLEAR CART
  // =========================

  const handleClear = async () => {
    try {
      setClearing(true);

      await clearCart();

      await fetchCart();
    } catch (error) {
      console.log("CLEAR CART ERROR:", error);
    } finally {
      setClearing(false);
    }
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <main className="min-h-[65vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2
            size={28}
            className="animate-spin"
          />

          <p className="text-sm text-gray-500">
            Loading your cart...
          </p>
        </div>
      </main>
    );
  }

  // =========================
  // EMPTY CART
  // =========================

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-5">
        <div className="text-center max-w-md">

          <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center">
            <ShoppingBag
              size={30}
              strokeWidth={1.5}
            />
          </div>

          <p className="mt-7 text-[11px] uppercase tracking-[0.3em] text-gray-400">
            OVERLAYS / CART
          </p>

          <h1 className="mt-3 text-3xl sm:text-4xl font-black">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-sm text-gray-500 leading-6">
            Looks like you haven't added anything to your
            cart yet.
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

  // =========================
  // TOTAL ITEMS
  // =========================

  const totalItems = cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-white">

      {/* =========================
          HEADER
      ========================= */}

      <section className="border-b border-gray-100">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-7 md:py-8">

          <div className="flex items-end justify-between gap-4">

            <div>

              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-gray-400">
                OVERLAYS / CART
              </p>

              <h1 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight">
                Shopping Cart
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                {totalItems}{" "}
                {totalItems === 1 ? "item" : "items"} in your cart
              </p>

            </div>

            <button
              type="button"
              onClick={handleClear}
              disabled={clearing}
              className="
                text-xs
                sm:text-sm
                text-gray-500
                hover:text-red-500
                transition
                disabled:opacity-50
              "
            >
              {clearing ? "Clearing..." : "Clear Cart"}
            </button>

          </div>

        </div>

      </section>


      {/* =========================
          CART CONTENT
      ========================= */}

      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-7 md:py-10">

        <div className="grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-12">

          {/* =========================
              LEFT - PRODUCTS
          ========================= */}

          <div className="space-y-4">

            {cart.items.map((item) => {

              const isUpdating =
                updatingItem === item._id;

              return (
                <article
                  key={item._id}
                  className="
                    relative
                    border
                    border-gray-100
                    rounded-2xl
                    p-3
                    sm:p-4
                    flex
                    gap-4
                    sm:gap-5
                    bg-white
                  "
                >

                  {/* PRODUCT IMAGE */}

                  <Link
                    href={`/product/${item.product._id}`}
                    className="
                      shrink-0
                      w-28
                      sm:w-36
                      aspect-[3/4]
                      rounded-xl
                      overflow-hidden
                      bg-gray-100
                    "
                  >
                    <img
                      src={
                        item.product.images?.[0] ||
                        "/placeholder.png"
                      }
                      alt={item.product.name}
                      className="
                        w-full
                        h-full
                        object-cover
                        hover:scale-105
                        transition-transform
                        duration-500
                      "
                    />
                  </Link>


                  {/* PRODUCT DETAILS */}

                  <div className="flex-1 min-w-0 py-1">

                    {item.product.subCategory && (
                      <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-gray-400">
                        {item.product.subCategory}
                      </p>
                    )}

                    <Link
                      href={`/product/${item.product._id}`}
                    >
                      <h2
                        className="
                          mt-1
                          text-sm
                          sm:text-lg
                          font-semibold
                          leading-snug
                          line-clamp-2
                          hover:text-gray-500
                          transition
                        "
                      >
                        {item.product.name}
                      </h2>
                    </Link>


                    {/* SIZE + COLOR */}

                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">

                      {item.size && (
                        <p>
                          Size:{" "}
                          <span className="text-black font-medium">
                            {item.size}
                          </span>
                        </p>
                      )}

                      {item.color && (
                        <p>
                          Color:{" "}
                          <span className="text-black font-medium capitalize">
                            {item.color}
                          </span>
                        </p>
                      )}

                    </div>


                    {/* PRICE */}

                    <p className="mt-3 text-base sm:text-lg font-bold">
                      ₹
                      {item.product.price?.toLocaleString(
                        "en-IN"
                      )}
                    </p>


                    {/* BOTTOM */}

                    <div className="flex items-center justify-between gap-3 mt-4">

                      {/* QUANTITY */}

                      <div
                        className="
                          inline-flex
                          items-center
                          border
                          border-gray-200
                          rounded-full
                          overflow-hidden
                          h-10
                        "
                      >

                        <button
                          type="button"
                          disabled={
                            item.quantity <= 1 ||
                            isUpdating
                          }
                          onClick={() =>
                            handleQuantity(
                              item._id,
                              item.quantity - 1
                            )
                          }
                          className="
                            w-10
                            h-full
                            flex
                            items-center
                            justify-center
                            hover:bg-gray-100
                            disabled:opacity-30
                            transition
                          "
                        >
                          <Minus size={14} />
                        </button>

                        <span className="w-8 text-center text-sm font-semibold">
                          {isUpdating ? "..." : item.quantity}
                        </span>

                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() =>
                            handleQuantity(
                              item._id,
                              item.quantity + 1
                            )
                          }
                          className="
                            w-10
                            h-full
                            flex
                            items-center
                            justify-center
                            hover:bg-gray-100
                            disabled:opacity-30
                            transition
                          "
                        >
                          <Plus size={14} />
                        </button>

                      </div>


                      {/* REMOVE */}

                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() =>
                          handleRemove(item._id)
                        }
                        className="
                          flex
                          items-center
                          gap-1.5
                          text-xs
                          sm:text-sm
                          text-gray-400
                          hover:text-red-500
                          disabled:opacity-40
                          transition
                        "
                      >
                        <Trash2 size={15} />

                        <span className="hidden sm:inline">
                          Remove
                        </span>
                      </button>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>


          {/* =========================
              ORDER SUMMARY
          ========================= */}

          <aside>

            <div
              className="
                border
                border-gray-200
                rounded-2xl
                p-5
                sm:p-6
                lg:sticky
                lg:top-28
              "
            >

              <h2 className="text-xl font-bold">
                Order Summary
              </h2>


              <div className="mt-6 space-y-4 text-sm">

                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>

                  <span className="text-black">
                    ₹
                    {cart.totalPrice?.toLocaleString(
                      "en-IN"
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>

                  <span className="text-green-600 font-medium">
                    Free
                  </span>
                </div>

              </div>


              <div className="border-t border-gray-100 my-5" />


              <div className="flex justify-between items-center">

                <span className="font-semibold">
                  Total
                </span>

                <span className="text-xl font-black">
                  ₹
                  {cart.totalPrice?.toLocaleString(
                    "en-IN"
                  )}
                </span>

              </div>


              {/* CHECKOUT */}

              <button
                type="button"
                onClick={() =>
                  router.push("/checkout")
                }
                className="
                  w-full
                  h-14
                  mt-6
                  rounded-full
                  bg-black
                  text-white
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-sm
                  font-semibold
                  hover:bg-gray-800
                  active:scale-[0.98]
                  transition
                "
              >
                Proceed to Checkout

                <ArrowRight size={17} />
              </button>


              <Link
                href="/products"
                className="
                  flex
                  items-center
                  justify-center
                  mt-4
                  text-xs
                  text-gray-500
                  hover:text-black
                  transition
                "
              >
                Continue Shopping
              </Link>

              <p className="mt-5 text-center text-[10px] text-gray-400">
                Secure checkout • Easy returns
              </p>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}