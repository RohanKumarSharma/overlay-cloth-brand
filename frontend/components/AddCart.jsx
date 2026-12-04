// "use client";

// import { useState } from "react";
// import { addToCart } from "@/services/cartApi";

// export default function AddCart({ product }) {
//   const [size, setSize] = useState("");

//   const [loading, setLoading] = useState(false);

//   const handleCart = async () => {
//     try {
//       setLoading(true);

//       await addToCart({
//         productId: product._id,

//         quantity: 1,

//         size: size,

//         color: product.colors[0] || "",
//       });

//       alert("Added to cart");
//     } catch (error) {
//       console.log(error);

//       alert("Login required");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="mt-8">
//       <h3 className="font-semibold mb-3">Select Size</h3>

//       <div className="flex gap-3">
//         {product.sizes.map((item) => (
//           <button
//             key={item}
//             onClick={() => setSize(item)}
//             className={`
// border
// px-5
// py-2
// rounded

// ${size === item ? "bg-black text-white" : ""}

// `}
//           >
//             {item}
//           </button>
//         ))}
//       </div>

//       <button
//         disabled={!size || loading}
//         onClick={handleCart}
//         className="
// mt-8
// bg-black
// text-white
// px-10
// py-3
// rounded-full
// disabled:bg-gray-400
// "
//       >
//         {loading ? "Adding..." : "Add To Cart"}
//       </button>
//     </div>
//   );
// }




"use client";

import { useState } from "react";
import { ShoppingBag, Check, Loader2 } from "lucide-react";
import { addToCart } from "@/services/cartApi";

export default function AddCart({ product }) {
  const [size, setSize] = useState("");
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const handleCart = async () => {
    if (!size) return;

    try {
      setLoading(true);

      await addToCart({
        productId: product._id,
        quantity: 1,
        size: size,
        color: product.colors?.[0] || "",
      });

      setAdded(true);

      setTimeout(() => {
        setAdded(false);
      }, 2000);
    } catch (error) {
      console.log(error);

      alert(
        error?.response?.data?.message ||
          "Please login to add this product to cart"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 border-t border-gray-100 pt-7">

      {/* =========================
          SIZE
      ========================= */}

      <div>
        <div className="flex items-center justify-between mb-4">

          <h3 className="text-sm font-semibold uppercase tracking-wider">
            Select Size
          </h3>

          <button
            type="button"
            className="text-xs text-gray-500 underline underline-offset-4 hover:text-black transition"
          >
            Size Guide
          </button>

        </div>

        <div className="grid grid-cols-4 sm:flex sm:flex-wrap gap-2.5">

          {product.sizes?.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSize(item)}
              className={`
                h-12
                min-w-[58px]
                px-4
                rounded-xl
                border
                text-sm
                font-medium
                transition-all
                duration-200

                ${
                  size === item
                    ? "bg-black text-white border-black shadow-md"
                    : "bg-white text-black border-gray-200 hover:border-black"
                }
              `}
            >
              {item}
            </button>
          ))}

        </div>
      </div>


      {/* =========================
          SELECTED SIZE
      ========================= */}

      <div className="min-h-[24px] mt-4">

        {size && (
          <p className="text-xs text-gray-500 flex items-center gap-1.5">
            <Check size={14} className="text-green-600" />
            Size <span className="font-semibold text-black">{size}</span> selected
          </p>
        )}

      </div>


      {/* =========================
          ADD TO CART
      ========================= */}

      <button
        type="button"
        disabled={!size || loading}
        onClick={handleCart}
        className={`
          w-full
          h-14
          mt-4
          rounded-full
          flex
          items-center
          justify-center
          gap-2.5
          text-sm
          font-semibold
          tracking-wide
          transition-all
          duration-300

          ${
            !size
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-black text-white hover:bg-gray-800 active:scale-[0.98]"
          }
        `}
      >

        {loading ? (
          <>
            <Loader2
              size={18}
              className="animate-spin"
            />
            Adding to cart...
          </>
        ) : added ? (
          <>
            <Check size={18} />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingBag size={18} />
            Add to Cart
          </>
        )}

      </button>


      {/* =========================
          INFO
      ========================= */}

      <div className="grid grid-cols-2 gap-3 mt-5">

        <div className="rounded-xl bg-gray-50 p-3">
          <p className="text-xs font-medium">
            Secure Checkout
          </p>
          <p className="text-[11px] text-gray-500 mt-1">
            Safe & protected payment
          </p>
        </div>

        <div className="rounded-xl bg-gray-50 p-3">
          <p className="text-xs font-medium">
            Easy Returns
          </p>
          <p className="text-[11px] text-gray-500 mt-1">
            Simple return process
          </p>
        </div>

      </div>

    </div>
  );
}