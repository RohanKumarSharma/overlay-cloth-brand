"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/services/api";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();

  const productId = params.id;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: "men",
    subCategory: "tshirts",
    price: "",
    originalPrice: "",
    images: "",
    sizes: [],
    colors: [],
    description: "",
    stockCount: 0,
  });

  // =========================
  // Get Product
  // =========================

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(
          `/products/${productId}`
        );

        const product = res.data.product;

        setForm({
          name: product.name || "",
          category: product.category || "men",
          subCategory:
            product.subCategory || "tshirts",
          price: product.price || "",
          originalPrice:
            product.originalPrice || "",
          images:
            product.images?.join(", ") || "",
          sizes: product.sizes || [],
          colors: product.colors || [],
          description:
            product.description || "",
          stockCount:
            product.stockCount || 0,
        });
      } catch (error) {
        console.log("Fetch Product Error:", error);

        alert(
          error.response?.data?.message ||
            "Failed to load product"
        );

        router.push("/seller/products");
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId, router]);

  // =========================
  // Input Change
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // Size
  // =========================

  const handleSizeChange = (size) => {
    setForm((prev) => ({
      ...prev,

      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(
            (item) => item !== size
          )
        : [...prev.sizes, size],
    }));
  };

  // =========================
  // Color
  // =========================

  const handleColorChange = (color) => {
    setForm((prev) => ({
      ...prev,

      colors: prev.colors.includes(color)
        ? prev.colors.filter(
            (item) => item !== color
          )
        : [...prev.colors, color],
    }));
  };

  // =========================
  // Update Product
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const productData = {
        name: form.name,

        category: form.category,

        subCategory: form.subCategory,

        price: Number(form.price),

        originalPrice:
          Number(form.originalPrice),

        images: form.images
          ? form.images
              .split(",")
              .map((url) => url.trim())
              .filter(Boolean)
          : [],

        sizes: form.sizes,

        colors: form.colors,

        description: form.description,

        stockCount: Number(form.stockCount),
      };

      console.log(
        "Updating Product:",
        productData
      );

      const res = await api.put(
        `/products/${productId}`,
        productData
      );

      console.log(
        "Update Response:",
        res.data
      );

      if (res.data.success) {
        alert("✅ Product updated successfully");

        router.push("/seller/products");
      }
    } catch (error) {
      console.log(
        "Update Product Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to update product"
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // Loading
  // =========================

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading product...
      </div>
    );
  }

  // =========================
  // UI
  // =========================

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">

      <div className="mb-8">
        <p className="text-sm text-gray-500">
          Seller Panel
        </p>

        <h1 className="text-3xl font-bold">
          Edit Product
        </h1>

        <p className="text-gray-500 mt-1">
          Update your product information.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-2xl p-6 md:p-8 space-y-8"
      >

        {/* Basic Information */}

        <section>
          <h2 className="text-xl font-semibold mb-5">
            Basic Information
          </h2>

          <div className="space-y-4">

            <div>
              <label className="block text-sm font-medium mb-2">
                Product Name
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-xl p-3"
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                >
                  <option value="men">
                    Men
                  </option>

                  <option value="women">
                    Women
                  </option>

                  <option value="unisex">
                    Unisex
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Sub Category
                </label>

                <select
                  name="subCategory"
                  value={form.subCategory}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                >
                  <option value="tshirts">
                    T-Shirts
                  </option>

                  <option value="hoodies">
                    Hoodies
                  </option>

                  <option value="bottomwear">
                    Bottomwear
                  </option>

                  <option value="jackets">
                    Jackets
                  </option>
                </select>
              </div>

            </div>
          </div>
        </section>

        {/* Pricing */}

        <section>
          <h2 className="text-xl font-semibold mb-5">
            Pricing & Stock
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <div>
              <label className="block text-sm font-medium mb-2">
                Selling Price
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                min="1"
                className="w-full border rounded-xl p-3"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Original Price
              </label>

              <input
                type="number"
                name="originalPrice"
                value={form.originalPrice}
                onChange={handleChange}
                min="1"
                className="w-full border rounded-xl p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Stock
              </label>

              <input
                type="number"
                name="stockCount"
                value={form.stockCount}
                onChange={handleChange}
                min="0"
                className="w-full border rounded-xl p-3"
              />
            </div>

          </div>
        </section>

        {/* Images */}

        <section>
          <h2 className="text-xl font-semibold mb-2">
            Product Images
          </h2>

          <p className="text-sm text-gray-500 mb-4">
            Multiple URLs comma se separate karo.
          </p>

          <textarea
            name="images"
            value={form.images}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 h-24"
          />
        </section>

        {/* Sizes */}

        <section>
          <h2 className="text-xl font-semibold mb-4">
            Available Sizes
          </h2>

          <div className="flex flex-wrap gap-3">

            {["S", "M", "L", "XL"].map(
              (size) => (
                <button
                  type="button"
                  key={size}
                  onClick={() =>
                    handleSizeChange(size)
                  }
                  className={`px-5 py-3 rounded-xl border ${
                    form.sizes.includes(size)
                      ? "bg-black text-white"
                      : "bg-white"
                  }`}
                >
                  {size}
                </button>
              )
            )}

          </div>
        </section>

        {/* Colors */}

        <section>
          <h2 className="text-xl font-semibold mb-4">
            Available Colors
          </h2>

          <div className="flex flex-wrap gap-3">

            {[
              "Black",
              "White",
              "Red",
              "Blue",
              "Green",
            ].map((color) => (
              <button
                type="button"
                key={color}
                onClick={() =>
                  handleColorChange(color)
                }
                className={`px-5 py-3 rounded-xl border ${
                  form.colors.includes(color)
                    ? "bg-black text-white"
                    : "bg-white"
                }`}
              >
                {color}
              </button>
            ))}

          </div>
        </section>

        {/* Description */}

        <section>
          <h2 className="text-xl font-semibold mb-4">
            Description
          </h2>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 h-32"
            required
          />
        </section>

        {/* Buttons */}

        <div className="border-t pt-6 flex justify-end gap-3">

          <button
            type="button"
            onClick={() =>
              router.push("/seller/products")
            }
            className="px-6 py-3 border rounded-xl"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 bg-black text-white rounded-xl disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : "Save Changes"}
          </button>

        </div>

      </form>
    </div>
  );
}