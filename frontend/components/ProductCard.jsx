"use client";

import Link from "next/link";
import { Heart, ArrowUpRight, Star } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductCard({ product }) {
  const { wishlist, add, remove } = useWishlist();

  const isWishlisted = wishlist.some(
    (item) => item._id === product._id
  );

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      if (isWishlisted) {
        await remove(product._id);
      } else {
        await add(product._id);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <article className="group relative">

      {/* =================================
          PRODUCT IMAGE
      ================================= */}

      <Link
        href={`/product/${product._id}`}
        className="block"
      >
        <div
          className="
            relative
            overflow-hidden
            rounded-2xl
            bg-gray-100
            aspect-[3/4]
          "
        >

          <img
            src={
              product.images?.[0] ||
              "https://via.placeholder.com/500"
            }
            alt={product.name}
            className="
              absolute
              inset-0
              w-full
              h-full
              object-cover
              transition-transform
              duration-700
              ease-out
              group-hover:scale-105
            "
          />

          {/* IMAGE GRADIENT */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/30
              via-transparent
              to-transparent
              opacity-0
              group-hover:opacity-100
              transition
              duration-500
            "
          />

          {/* =================================
              DISCOUNT BADGE
          ================================= */}

          {product.discount > 0 && (
            <span
              className="
                absolute
                top-3
                left-3
                bg-white
                text-black
                px-3
                py-1.5
                rounded-full
                text-[11px]
                font-bold
                tracking-wide
                shadow-sm
              "
            >
              {product.discount}% OFF
            </span>
          )}

          {/* =================================
              WISHLIST
          ================================= */}

          <button
            type="button"
            onClick={handleWishlist}
            aria-label={
              isWishlisted
                ? "Remove from wishlist"
                : "Add to wishlist"
            }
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
              transition
              hover:scale-110
              active:scale-95
              z-10
            "
          >
            <Heart
              size={19}
              strokeWidth={1.8}
              fill={
                isWishlisted
                  ? "currentColor"
                  : "none"
              }
              className={
                isWishlisted
                  ? "text-red-500"
                  : "text-black"
              }
            />
          </button>

          {/* =================================
              VIEW PRODUCT
          ================================= */}

          <div
            className="
              absolute
              bottom-4
              left-4
              right-4
              hidden
              md:flex
              justify-center
              opacity-0
              translate-y-3
              group-hover:opacity-100
              group-hover:translate-y-0
              transition-all
              duration-300
            "
          >
            <span
              className="
                bg-white
                text-black
                px-5
                py-2.5
                rounded-full
                text-xs
                font-semibold
                flex
                items-center
                gap-2
                shadow-lg
              "
            >
              VIEW PRODUCT
              <ArrowUpRight size={14} />
            </span>
          </div>

        </div>
      </Link>


      {/* =================================
          PRODUCT DETAILS
      ================================= */}

      <div className="pt-4 px-1">

        {/* CATEGORY */}

        {product.subCategory && (
          <p
            className="
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-gray-400
              font-medium
            "
          >
            {product.subCategory}
          </p>
        )}

        {/* NAME */}

        <Link href={`/product/${product._id}`}>
          <h3
            className="
              mt-1.5
              text-sm
              sm:text-base
              font-semibold
              text-gray-900
              line-clamp-2
              leading-snug
              hover:text-gray-500
              transition
            "
          >
            {product.name}
          </h3>
        </Link>


        {/* =================================
            RATING
        ================================= */}

        <div className="flex items-center gap-1.5 mt-2">

          <div className="flex items-center gap-[2px]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={12}
                fill={
                  star <=
                  Math.round(product.ratings || 0)
                    ? "currentColor"
                    : "none"
                }
                className={
                  star <=
                  Math.round(product.ratings || 0)
                    ? "text-yellow-500"
                    : "text-gray-300"
                }
              />
            ))}
          </div>

          {product.numReviews > 0 && (
            <span className="text-[11px] text-gray-400">
              ({product.numReviews})
            </span>
          )}

        </div>


        {/* =================================
            PRICE
        ================================= */}

        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 mt-2">

          <span className="text-base sm:text-lg font-bold text-black">
            ₹{product.price?.toLocaleString("en-IN")}
          </span>

          {product.originalPrice && (
            <span className="text-xs sm:text-sm text-gray-400 line-through">
              ₹
              {product.originalPrice?.toLocaleString(
                "en-IN"
              )}
            </span>
          )}

        </div>

      </div>

    </article>
  );
}