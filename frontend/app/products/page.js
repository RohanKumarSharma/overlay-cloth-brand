import Link from "next/link";
import { getProducts } from "@/services/productApi";
import ProductCard from "@/components/ProductCard";
import Filters from "./Filters";

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;

  const search = params?.search || "";
  const category = params?.category || "";
  const subCategory = params?.subCategory || "";
  const minPrice = params?.minPrice || "";
  const maxPrice = params?.maxPrice || "";
  const sort = params?.sort || "";

  const data = await getProducts({
    search,
    category,
    subCategory,
    minPrice,
    maxPrice,
    sort,
  });

  const products = data?.products || [];

  const hasActiveFilters =
    search ||
    category ||
    subCategory ||
    minPrice ||
    maxPrice ||
    sort;

  return (
    <main className="bg-white min-h-screen">

      {/* =========================================
          PAGE HEADER
      ========================================= */}

      <section className="border-b border-gray-100">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-5 pb-5 md:pt-6 md:pb-5">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">

            <div>

              <p className="text-[11px] uppercase tracking-[0.35em] text-gray-400 font-medium">
                OVERLAYS / COLLECTION
              </p>

              <h1 className="mt-2 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none">
                {category
                  ? `${category.charAt(0).toUpperCase()}${category.slice(1)}`
                  : subCategory
                  ? subCategory === "bottomwear"
                    ? "Bottomwear"
                    : `${subCategory.charAt(0).toUpperCase()}${subCategory.slice(1)}`
                  : search
                  ? "Search Results"
                  : "All Products"}
              </h1>

              <p className="mt-2 text-sm sm:text-base text-gray-500 max-w-xl leading-5">
                Discover premium streetwear designed for
                everyday confidence and modern style.
              </p>

            </div>

            {/* PRODUCT COUNT */}

            <div className="text-sm text-gray-500 md:text-right">
              <span className="text-black font-semibold">
                {products.length}
              </span>{" "}
              {products.length === 1 ? "Product" : "Products"}
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          FILTERS
      ========================================= */}

      <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-3 md:pt-4">
        <Filters />
      </div>


      {/* =========================================
          ACTIVE SEARCH / FILTER INFO
      ========================================= */}


      {/* =========================================
          PRODUCTS
      ========================================= */}

      <section className="max-w-7xl mx-auto px-5 sm:px-6 pb-12">

        {products.length > 0 ? (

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
              gap-y-10
              sm:gap-y-12
            "
          >

            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}

          </div>

        ) : (

          /* =====================================
             EMPTY STATE
          ===================================== */

          <div className="py-24 text-center">

            <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-2xl">
              🛍️
            </div>

            <h2 className="text-2xl font-bold mt-6">
              No products found
            </h2>

            <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
              We couldn't find anything matching your
              current search or filters.
            </p>

            <Link
              href="/products"
              className="
                inline-flex
                items-center
                justify-center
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
              View All Products
            </Link>

          </div>

        )}

      </section>

    </main>
  );
}