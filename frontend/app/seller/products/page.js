"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/services/api";

export default function SellerProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  // =====================================
  // Fetch Seller Products
  // =====================================

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products/seller/my-products");

      console.log("Seller Products:", res.data);

      setProducts(res.data.products || []);
    } catch (error) {
      console.log("Seller Products Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // =====================================
  // Delete Product
  // =====================================

  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const res = await api.delete(`/products/${productId}`);

      console.log("Delete Product Response:", res.data);

      if (res.data.success) {
        alert("✅ Product deleted successfully");

        setProducts((prevProducts) =>
          prevProducts.filter((product) => product._id !== productId),
        );
      }
    } catch (error) {
      console.log("Delete Product Error:", error);

      alert(error.response?.data?.message || "Failed to delete product");
    }
  };

  // =====================================
  // Edit Product
  // =====================================

  const handleEdit = (productId) => {
    router.push(`/seller/products/edit/${productId}`);
  };

  // =====================================
  // Loading
  // =====================================

  if (loading) {
    return <div className="p-10 text-center">Loading products...</div>;
  }

  // =====================================
  // UI
  // =====================================

  return (
    <div className="p-6 md:p-10">
      {/* ================= HEADER ================= */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <p className="text-sm text-gray-500">Seller Panel</p>

          <h1 className="text-3xl font-bold">My Products</h1>

          <p className="text-gray-500 mt-1">Manage all your store products.</p>
        </div>

        <Link
          href="/seller/products/create"
          className="bg-black text-white px-5 py-3 rounded-xl font-medium hover:bg-gray-800 transition text-center"
        >
          + Add Product
        </Link>
      </div>

      {/* ================= NO PRODUCTS ================= */}

      {products.length === 0 ? (
        <div className="bg-white border rounded-2xl p-12 text-center">
          <div className="text-5xl mb-4">🛍️</div>

          <h2 className="text-xl font-semibold">No Products Yet</h2>

          <p className="text-gray-500 mt-2 mb-6">
            Add your first product to start selling.
          </p>

          <Link
            href="/seller/products/create"
            className="inline-block bg-black text-white px-6 py-3 rounded-xl"
          >
            Add Product
          </Link>
        </div>
      ) : (
        /* ================= PRODUCTS ================= */

        <div className="bg-white border rounded-2xl overflow-hidden">
          {/* Desktop Header */}

          <div className="hidden md:grid grid-cols-12 gap-4 p-5 bg-gray-50 border-b text-sm font-semibold text-gray-600">
            <div className="col-span-4">Product</div>

            <div className="col-span-2">Category</div>

            <div className="col-span-2">Price</div>

            <div className="col-span-1">Stock</div>

            <div className="col-span-1">Status</div>

            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* ================= PRODUCT LIST ================= */}

          {products.map((product) => (
            <div key={product._id} className="p-5 border-b last:border-b-0">
              {/* ================= DESKTOP ================= */}

              <div className="hidden md:grid grid-cols-12 gap-4 items-center">
                {/* Product */}

                <div className="col-span-4 flex items-center gap-4">
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-xl border"
                  />

                  <div>
                    <h2 className="font-semibold">{product.name}</h2>

                    <p className="text-sm text-gray-500">
                      {product.subCategory}
                    </p>
                  </div>
                </div>

                {/* Category */}

                <div className="col-span-2 capitalize">{product.category}</div>

                {/* Price */}

                <div className="col-span-2">
                  <p className="font-semibold">₹{product.price}</p>

                  {product.originalPrice && (
                    <p className="text-sm text-gray-400 line-through">
                      ₹{product.originalPrice}
                    </p>
                  )}
                </div>

                {/* Stock */}

                <div className="col-span-1">{product.stockCount}</div>

                {/* Status */}

                <div className="col-span-1">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      product.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                {/* Actions */}

                <div className="col-span-2 flex justify-end gap-2">
                  <button
                    onClick={() => handleEdit(product._id)}
                    className="px-4 py-2 border border-black rounded-lg text-sm font-medium hover:bg-black hover:text-white transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(product._id)}
                    className="px-4 py-2 border border-red-500 text-red-500 rounded-lg text-sm font-medium hover:bg-red-500 hover:text-white transition"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {/* ================= MOBILE ================= */}

              <div className="md:hidden">
                <div className="flex gap-4">
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-xl border"
                  />

                  <div className="flex-1">
                    <h2 className="font-semibold">{product.name}</h2>

                    <p className="text-sm text-gray-500 capitalize">
                      {product.category} · {product.subCategory}
                    </p>

                    <p className="font-bold mt-2">₹{product.price}</p>
                  </div>
                </div>

                {/* Mobile Stock + Status */}

                <div className="flex justify-between items-center mt-4 text-sm">
                  <span>
                    Stock: <strong>{product.stockCount}</strong>
                  </span>

                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      product.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                {/* Mobile Actions */}

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleEdit(product._id)}
                    className="flex-1 border border-black py-2 rounded-lg font-medium hover:bg-black hover:text-white transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(product._id)}
                    className="flex-1 border border-red-500 text-red-500 py-2 rounded-lg font-medium hover:bg-red-500 hover:text-white transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
