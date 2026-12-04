"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");

  const [mobileFilters, setMobileFilters] = useState(false);

  // -----------------------------
  // Search
  // -----------------------------
  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams(searchParams.toString());

    if (search.trim()) {
      params.set("search", search.trim());
    } else {
      params.delete("search");
    }

    router.push(`/products?${params.toString()}`);
  };

  // -----------------------------
  // Category
  // -----------------------------
  const handleCategory = (value) => {
  const params = new URLSearchParams(searchParams.toString());

  params.delete("category");
  params.delete("subCategory");

  if (value === "men" || value === "women") {
    params.set("category", value);
  }

  if (
    value === "hoodies" ||
    value === "jackets" ||
    value === "tshirts" ||
    value === "oversized-tshirts" ||
    value === "bottomwear"
  ) {
    params.set("subCategory", value);
  }

  router.push(`/products?${params.toString()}`);
};

  // -----------------------------
  // Price
  // -----------------------------
  const handlePrice = (value) => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("minPrice");
    params.delete("maxPrice");

    if (value) {
      const [min, max] = value.split("-");

      params.set("minPrice", min);
      params.set("maxPrice", max);
    }

    router.push(`/products?${params.toString()}`);
  };

  // -----------------------------
  // Sort
  // -----------------------------
  const handleSort = (value) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }

    router.push(`/products?${params.toString()}`);
  };

  // -----------------------------
  // Clear filters
  // -----------------------------
  const clearFilters = () => {
    router.push("/products");
    setSearch("");
    setMobileFilters(false);
  };

  const hasFilters =
    searchParams.get("search") ||
    searchParams.get("category") ||
    searchParams.get("subCategory") ||
    searchParams.get("minPrice") ||
    searchParams.get("maxPrice") ||
    searchParams.get("sort");

  return (
    <div className="mb-6">
      {/* =========================================
          SEARCH BAR
      ========================================= */}
      <form onSubmit={handleSearch} className="flex w-full gap-2 mb-6">
        <div className="relative flex-1">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full
              h-14
              pl-12
              pr-4
              rounded-2xl
              border
              border-gray-200
              bg-gray-50
              text-base
              outline-none
              transition
              focus:bg-white
              focus:border-black
              focus:ring-2
              focus:ring-black/5
            "
          />
        </div>

        <button
          type="submit"
          className="
            h-14
            px-7
            rounded-2xl
            bg-black
            text-white
            font-medium
            hover:bg-gray-800
            transition
            active:scale-[0.98]
          "
        >
          Search
        </button>
      </form>

      {/* =========================================
          MOBILE FILTER BUTTON
      ========================================= */}
      <div className="flex items-center justify-between md:hidden mb-5">
        <button
          onClick={() => setMobileFilters(true)}
          className="
            flex
            items-center
            gap-2
            px-5
            py-3
            rounded-xl
            border
            border-gray-200
            bg-white
            font-medium
            shadow-sm
          "
        >
          <SlidersHorizontal size={18} />
          Filters
        </button>

        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-gray-500 hover:text-black"
          >
            Clear all
          </button>
        )}
      </div>

      {/* =========================================
          DESKTOP FILTERS
      ========================================= */}
      <div className="hidden md:flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          {/* Category */}
          <select
            value={
              searchParams.get("category") ||
              searchParams.get("subCategory") ||
              ""
            }
            onChange={(e) => handleCategory(e.target.value)}
            className="
              h-12
              min-w-[170px]
              px-4
              rounded-xl
              border
              border-gray-200
              bg-white
              text-sm
              font-medium
              outline-none
              cursor-pointer
              hover:border-gray-400
              transition
            "
          >
            <option value="">All Categories</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="tshirts">T-Shirts</option>
            <option value="oversized-tshirts">Oversized T-Shirts</option>
            <option value="hoodies">Hoodies</option>
            <option value="jackets">Jackets</option>
            <option value="bottomwear">Bottomwear</option>
          </select>

          {/* Price */}
          <select
            value={`${searchParams.get("minPrice") || ""}-${
              searchParams.get("maxPrice") || ""
            }`}
            onChange={(e) => handlePrice(e.target.value)}
            className="
              h-12
              min-w-[170px]
              px-4
              rounded-xl
              border
              border-gray-200
              bg-white
              text-sm
              font-medium
              outline-none
              cursor-pointer
              hover:border-gray-400
              transition
            "
          >
            <option value="-">All Prices</option>
            <option value="0-500">₹0 – ₹500</option>
            <option value="500-1000">₹500 – ₹1,000</option>
            <option value="1000-2000">₹1,000 – ₹2,000</option>
            <option value="2000-100000">₹2,000+</option>
          </select>

          {/* Sort */}
          <select
            value={searchParams.get("sort") || ""}
            onChange={(e) => handleSort(e.target.value)}
            className="
              h-12
              min-w-[170px]
              px-4
              rounded-xl
              border
              border-gray-200
              bg-white
              text-sm
              font-medium
              outline-none
              cursor-pointer
              hover:border-gray-400
              transition
            "
          >
            <option value="">Newest</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>
        </div>

        {/* Clear */}
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="
              text-sm
              text-gray-500
              hover:text-black
              transition
              whitespace-nowrap
            "
          >
            Clear all
          </button>
        )}
      </div>

      {/* =========================================
          MOBILE FILTER DRAWER
      ========================================= */}
      {mobileFilters && (
        <div className="fixed inset-0 z-[100] md:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileFilters(false)}
          />

          {/* Drawer */}
          <div
            className="
              absolute
              bottom-0
              left-0
              right-0
              bg-white
              rounded-t-3xl
              p-6
              shadow-2xl
              animate-[slideUp_.25s_ease-out]
            "
          >
            <div className="flex items-center justify-between mb-7">
              <div>
                <h2 className="text-xl font-bold">Filters</h2>

                <p className="text-sm text-gray-500 mt-1">
                  Refine your collection
                </p>
              </div>

              <button
                onClick={() => setMobileFilters(false)}
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-gray-100
                  flex
                  items-center
                  justify-center
                "
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5">
              {/* Category */}
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Category
                </label>

                <select
                  value={
                    searchParams.get("category") ||
                    searchParams.get("subCategory") ||
                    ""
                  }
                  onChange={(e) => handleCategory(e.target.value)}
                  className="
                    w-full
                    h-13
                    px-4
                    rounded-xl
                    border
                    border-gray-200
                    bg-gray-50
                    outline-none
                  "
                >
                  <option value="">All Categories</option>
                  <option value="men">Men</option>
                  <option value="women">Women</option>
                  <option value="tshirts">T-Shirts</option>
                  <option value="hoodies">Hoodies</option>
                  <option value="jackets">Jackets</option>
                  <option value="bottomwear">Bottomwear</option>
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="text-sm font-medium mb-2 block">Price</label>

                <select
                  value={`${searchParams.get("minPrice") || ""}-${
                    searchParams.get("maxPrice") || ""
                  }`}
                  onChange={(e) => handlePrice(e.target.value)}
                  className="
                    w-full
                    h-13
                    px-4
                    rounded-xl
                    border
                    border-gray-200
                    bg-gray-50
                    outline-none
                  "
                >
                  <option value="-">All Prices</option>
                  <option value="0-500">₹0 – ₹500</option>
                  <option value="500-1000">₹500 – ₹1,000</option>
                  <option value="1000-2000">₹1,000 – ₹2,000</option>
                  <option value="2000-100000">₹2,000+</option>
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Sort By
                </label>

                <select
                  value={searchParams.get("sort") || ""}
                  onChange={(e) => handleSort(e.target.value)}
                  className="
                    w-full
                    h-13
                    px-4
                    rounded-xl
                    border
                    border-gray-200
                    bg-gray-50
                    outline-none
                  "
                >
                  <option value="">Newest</option>
                  <option value="low">Price: Low → High</option>
                  <option value="high">Price: High → Low</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => setMobileFilters(false)}
              className="
                w-full
                h-14
                mt-7
                rounded-2xl
                bg-black
                text-white
                font-semibold
              "
            >
              Show Products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
