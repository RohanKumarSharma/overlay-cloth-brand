// "use client";

// import { useEffect } from "react";
// import Link from "next/link";
// import { useWishlist } from "@/context/WishlistContext";

// export default function WishlistPage() {
//   const { wishlist, fetchWishlist, remove } = useWishlist();

//   useEffect(() => {
//     fetchWishlist();
//   }, []);

//   if (wishlist.length === 0) {
//     return (
//       <main className="max-w-6xl mx-auto px-6 py-20 text-center">
//         <h1 className="text-3xl font-bold">
//           Your Wishlist is Empty ❤️
//         </h1>
//       </main>
//     );
//   }

//   return (
//     <main className="max-w-6xl mx-auto px-6 py-10">
//       <h1 className="text-3xl font-bold mb-8">
//         My Wishlist
//       </h1>

//       <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
//         {wishlist.map((product) => (
//           <div
//             key={product._id}
//             className="border rounded-xl overflow-hidden shadow-sm"
//           >
//             <Link href={`/product/${product._id}`}>
//               <img
//                 src={product.images?.[0]}
//                 alt={product.name}
//                 className="w-full h-64 object-cover"
//               />
//             </Link>

//             <div className="p-4">
//               <h2 className="font-semibold text-lg">
//                 {product.name}
//               </h2>

//               <p className="font-bold mt-2">
//                 ₹{product.price}
//               </p>

//               <button
//                 onClick={() => remove(product._id)}
//                 className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg"
//               >
//                 Remove
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </main>
//   );
// }



"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Heart, ArrowUpRight, ShoppingBag } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

export default function WishlistPage() {
  const { wishlist, fetchWishlist, remove } = useWishlist();

  useEffect(() => {
    fetchWishlist();
  }, []);

  // ==============================
  // EMPTY WISHLIST
  // ==============================

  if (wishlist.length === 0) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-5">
        <div className="text-center max-w-md">

          <div className="mx-auto w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
            <Heart size={30} strokeWidth={1.5} />
          </div>

          <p className="mt-7 text-[11px] uppercase tracking-[0.3em] text-gray-400">
            OVERLAYS / WISHLIST
          </p>

          <h1 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">
            Your Wishlist is Empty
          </h1>

          <p className="mt-3 text-sm text-gray-500 leading-6">
            Save your favourite pieces here and come back
            whenever you're ready.
          </p>

          <Link
            href="/products"
            className="
              inline-flex
              items-center
              gap-2
              mt-7
              px-7
              py-3.5
              rounded-full
              bg-black
              text-white
              text-sm
              font-semibold
              hover:bg-gray-800
              transition
            "
          >
            <ShoppingBag size={17} />
            Explore Products
          </Link>

        </div>
      </main>
    );
  }

  // ==============================
  // WISHLIST
  // ==============================

  return (
    <main className="min-h-screen bg-white">

      {/* ==============================
          HEADER
      ============================== */}

      <section className="border-b border-gray-100">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-7 pb-7 md:pt-9 md:pb-8">

          <div className="flex items-end justify-between gap-5">

            <div>

              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-gray-400 font-medium">
                OVERLAYS / WISHLIST
              </p>

              <h1 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight leading-none">
                My Wishlist
              </h1>

              <p className="mt-3 text-sm text-gray-500">
                {wishlist.length}{" "}
                {wishlist.length === 1 ? "item" : "items"} saved
              </p>

            </div>

            <Link
              href="/products"
              className="
                hidden
                sm:flex
                items-center
                gap-2
                text-sm
                font-medium
                hover:gap-3
                transition-all
              "
            >
              Continue Shopping
              <ArrowUpRight size={16} />
            </Link>

          </div>

        </div>

      </section>


      {/* ==============================
          PRODUCTS
      ============================== */}

      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-8 md:py-10">

        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-x-3
            sm:gap-x-5
            md:gap-x-6
            gap-y-8
            sm:gap-y-10
          "
        >

          {wishlist.map((product) => (

            <article
              key={product._id}
              className="group"
            >

              {/* ==============================
                  IMAGE
              ============================== */}

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-2xl
                  bg-gray-100
                  aspect-[3/4]
                "
              >

                <Link
                  href={`/product/${product._id}`}
                  className="block w-full h-full"
                >

                  <img
                    src={
                      product.images?.[0] ||
                      "https://via.placeholder.com/500"
                    }
                    alt={product.name}
                    className="
                      w-full
                      h-full
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-105
                    "
                  />

                </Link>

                {/* Wishlist Icon */}

                <button
                  type="button"
                  onClick={() => remove(product._id)}
                  aria-label="Remove from wishlist"
                  className="
                    absolute
                    top-3
                    right-3
                    w-10
                    h-10
                    rounded-full
                    bg-white/95
                    backdrop-blur
                    flex
                    items-center
                    justify-center
                    shadow-sm
                    z-10
                    transition
                    hover:scale-110
                    active:scale-95
                  "
                >
                  <Heart
                    size={19}
                    fill="currentColor"
                    className="text-red-500"
                  />
                </button>

                {/* Desktop View */}

                <Link
                  href={`/product/${product._id}`}
                  className="
                    absolute
                    bottom-4
                    left-4
                    right-4
                    hidden
                    md:flex
                    items-center
                    justify-center
                    gap-2
                    bg-white
                    text-black
                    rounded-full
                    py-3
                    text-xs
                    font-semibold
                    opacity-0
                    translate-y-3
                    group-hover:opacity-100
                    group-hover:translate-y-0
                    transition-all
                    duration-300
                  "
                >
                  VIEW PRODUCT
                  <ArrowUpRight size={14} />
                </Link>

              </div>


              {/* ==============================
                  DETAILS
              ============================== */}

              <div className="pt-4 px-0.5">

                {product.subCategory && (
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                    {product.subCategory}
                  </p>
                )}

                <Link href={`/product/${product._id}`}>
                  <h2
                    className="
                      mt-1.5
                      text-sm
                      sm:text-base
                      font-semibold
                      leading-snug
                      line-clamp-2
                      hover:text-gray-500
                      transition
                    "
                  >
                    {product.name}
                  </h2>
                </Link>

                <div className="flex items-center gap-2 mt-2">

                  <span className="text-base font-bold">
                    ₹{product.price?.toLocaleString("en-IN")}
                  </span>

                  {product.originalPrice && (
                    <span className="text-xs text-gray-400 line-through">
                      ₹
                      {product.originalPrice?.toLocaleString(
                        "en-IN"
                      )}
                    </span>
                  )}

                </div>

              </div>

            </article>

          ))}

        </div>

        {/* Mobile Continue Shopping */}

        <div className="sm:hidden mt-10 text-center">

          <Link
            href="/products"
            className="
              inline-flex
              items-center
              gap-2
              px-6
              py-3
              rounded-full
              bg-black
              text-white
              text-sm
              font-semibold
            "
          >
            Continue Shopping
            <ArrowUpRight size={15} />
          </Link>

        </div>

      </section>

    </main>
  );
}