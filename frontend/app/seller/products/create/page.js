"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api";
import { Upload, X, Loader2 } from "lucide-react";

export default function CreateProductPage() {
  const router = useRouter();

  // ==========================================
  // STATES
  // ==========================================

  const [loading, setLoading] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);

  // Selected files - Create Product tak sirf browser mein rahenge
  const [selectedImageFiles, setSelectedImageFiles] = useState([]);

  // Browser previews
  const [imagePreviews, setImagePreviews] = useState([]);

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
    stockCount: 50,
  });

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // SIZE CHANGE
  // ==========================================

  const handleSizeChange = (size) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((item) => item !== size)
        : [...prev.sizes, size],
    }));
  };

  // ==========================================
  // COLOR CHANGE
  // ==========================================

  const handleColorChange = (color) => {
    setForm((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((item) => item !== color)
        : [...prev.colors, color],
    }));
  };

  // ==========================================
  // SELECT IMAGE
  //
  // IMPORTANT:
  // Yahan ImageKit upload NAHI hoga.
  // Sirf local browser preview banega.
  // ==========================================

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files || []);

    if (!files.length) {
      return;
    }

    // Only allowed image types
    const validFiles = files.filter((file) =>
      ["image/jpeg", "image/png", "image/webp"].includes(file.type),
    );

    if (!validFiles.length) {
      alert("Please select JPG, PNG or WEBP images.");
      e.target.value = "";
      return;
    }

    const newFiles = [];
    const newPreviews = [];

    validFiles.forEach((file) => {
      const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

      newFiles.push({
        id,
        file,
      });

      // Local browser preview
      const previewUrl = URL.createObjectURL(file);

      newPreviews.push({
        id,
        name: file.name,
        url: previewUrl,
      });
    });

    // Save selected files
    setSelectedImageFiles((prev) => [...prev, ...newFiles]);

    // Show preview immediately
    setImagePreviews((prev) => [...prev, ...newPreviews]);

    // Same file dobara select kar sakte hain
    e.target.value = "";
  };

  // ==========================================
  // REMOVE SELECTED IMAGE
  // ==========================================

  const handleRemoveImage = (id) => {
    const imageToRemove = imagePreviews.find((image) => image.id === id);

    // Remove selected file
    setSelectedImageFiles((prev) => prev.filter((item) => item.id !== id));

    // Remove preview
    setImagePreviews((prev) => prev.filter((image) => image.id !== id));

    // Cleanup local preview URL
    if (imageToRemove?.url) {
      URL.revokeObjectURL(imageToRemove.url);
    }
  };

  // ==========================================
  // UPLOAD SELECTED FILES TO IMAGEKIT
  // ==========================================

  const uploadImagesToImageKit = async () => {
    if (!selectedImageFiles.length) {
      return [];
    }

    try {
      setUploadingImages(true);

      // ----------------------------------------
      // GET IMAGEKIT AUTH
      // ----------------------------------------

      const authRes = await api.get("/imagekit/auth");

      console.log("ImageKit Auth Response:", authRes.data);

      if (!authRes.data.success) {
        throw new Error("ImageKit authentication failed");
      }

      const { token, expire, signature } = authRes.data;

      const uploadedUrls = [];

      // ----------------------------------------
      // UPLOAD EACH IMAGE
      // ----------------------------------------

      for (const item of selectedImageFiles) {
        const file = item.file;

        const formData = new FormData();

        formData.append("file", file);

        formData.append("fileName", file.name);

        formData.append(
          "publicKey",
          process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY,
        );

        formData.append("signature", signature);

        formData.append("expire", expire);

        formData.append("token", token);

        // ImageKit folder
        formData.append("folder", "/product-site");

        // --------------------------------------
        // IMAGEKIT UPLOAD
        // --------------------------------------

        const uploadRes = await fetch(
          "https://upload.imagekit.io/api/v1/files/upload",
          {
            method: "POST",
            body: formData,
          },
        );

        const uploadData = await uploadRes.json();

        console.log("ImageKit Upload Response:", uploadData);

        if (!uploadRes.ok) {
          throw new Error(uploadData.message || "Image upload failed");
        }

        if (!uploadData.url) {
          throw new Error("ImageKit did not return image URL");
        }

        uploadedUrls.push(uploadData.url);
      }

      console.log("Uploaded Image URLs:", uploadedUrls);

      return uploadedUrls;
    } catch (error) {
      console.log("ImageKit Upload Error:", error);

      throw error;
    } finally {
      setUploadingImages(false);
    }
  };

  // ==========================================
  // CREATE PRODUCT
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // ----------------------------------------
      // 1. UPLOAD SELECTED FILES TO IMAGEKIT
      // ----------------------------------------

      const uploadedImageUrls = await uploadImagesToImageKit();

      // ----------------------------------------
      // 2. MANUAL IMAGE URLS
      // ----------------------------------------

      const manualImageUrls = form.images
        ? form.images
            .split(",")
            .map((url) => url.trim())
            .filter(Boolean)
        : [];

      // ----------------------------------------
      // 3. COMBINE MANUAL + IMAGEKIT URLS
      // ----------------------------------------

      const allImageUrls = [...manualImageUrls, ...uploadedImageUrls];

      // ----------------------------------------
      // 4. PRODUCT DATA
      // ----------------------------------------

      const productData = {
        name: form.name,

        category: form.category,

        subCategory: form.subCategory,

        price: Number(form.price),

        originalPrice: form.originalPrice
          ? Number(form.originalPrice)
          : undefined,

        images: allImageUrls,

        sizes: form.sizes,

        colors: form.colors,

        description: form.description,

        stockCount: Number(form.stockCount),
      };

      console.log("Creating Product:", productData);

      // ----------------------------------------
      // 5. CREATE PRODUCT API
      // ----------------------------------------

      const res = await api.post("/products", productData);

      console.log("Create Product Response:", res.data);

      if (res.data.success) {
        alert("✅ Product created successfully");

        router.push("/seller/products");
      }
    } catch (error) {
      console.log("Create Product Error:", error);

      alert(
        error.response?.data?.message ||
          error.message ||
          "Failed to create product",
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      {/* ======================================
          HEADER
      ====================================== */}

      <div className="mb-8">
        <p className="text-sm text-gray-500">Seller Panel</p>

        <h1 className="text-3xl font-bold">Add New Product</h1>

        <p className="text-gray-500 mt-1">Add a new product to your store.</p>
      </div>

      {/* ======================================
          FORM
      ====================================== */}

      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-2xl p-6 md:p-8 space-y-8"
      >
        {/* ====================================
            BASIC INFORMATION
        ==================================== */}

        <section>
          <h2 className="text-xl font-semibold mb-5">Basic Information</h2>

          <div className="space-y-4">
            {/* PRODUCT NAME */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Product Name
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Example: Oversized Black T-Shirt"
                className="w-full border rounded-xl p-3"
                required
              />
            </div>

            {/* CATEGORY */}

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
                  <option value="men">Men</option>

                  <option value="women">Women</option>

                  <option value="unisex">Unisex</option>
                </select>
              </div>

              {/* SUB CATEGORY */}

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
                  <option value="tshirts">T-Shirts</option>

                  <option value="oversized-tshirts">Oversized T-Shirt</option>

                  <option value="hoodies">Hoodies</option>

                  <option value="bottomwear">Bottomwear</option>

                  <option value="jackets">Jackets</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================
            PRICING & STOCK
        ====================================== */}

        <section>
          <h2 className="text-xl font-semibold mb-5">Pricing & Stock</h2>

          <div className="grid md:grid-cols-3 gap-4">
            {/* SELLING PRICE */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Selling Price
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="999"
                min="1"
                className="w-full border rounded-xl p-3"
                required
              />
            </div>

            {/* ORIGINAL PRICE */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Original Price
              </label>

              <input
                type="number"
                name="originalPrice"
                value={form.originalPrice}
                onChange={handleChange}
                placeholder="1499"
                min="1"
                className="w-full border rounded-xl p-3"
              />
            </div>

            {/* STOCK */}

            <div>
              <label className="block text-sm font-medium mb-2">Stock</label>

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

        {/* ======================================
            PRODUCT IMAGES
        ====================================== */}

        <section>
          <h2 className="text-xl font-semibold mb-2">Product Images</h2>

          <p className="text-sm text-gray-500 mb-5">
            Select images for preview. Images will upload to ImageKit only when
            you create the product.
          </p>

          {/* ====================================
              UPLOAD BOX
          ==================================== */}

          <div className="relative w-full">
            <div
              className={`relative flex flex-col items-center justify-center w-full min-h-44 border-2 border-dashed rounded-2xl transition ${
                loading || uploadingImages
                  ? "border-gray-200 bg-gray-50 opacity-60"
                  : "border-gray-200 cursor-pointer hover:border-black hover:bg-gray-50"
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                <Upload size={22} />
              </div>

              <p className="mt-3 text-sm font-semibold">
                Select Product Images
              </p>

              <p className="mt-1 text-xs text-gray-400">JPG, PNG or WEBP</p>

              <p className="mt-1 text-xs text-gray-400">
                You can select multiple images
              </p>

              <input
                id="product-images"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleImageSelect}
                disabled={loading || uploadingImages}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
              />
            </div>
          </div>

          {/* ====================================
              IMAGE PREVIEWS
          ==================================== */}

          {imagePreviews.length > 0 && (
            <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Selected Images
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    These images will be uploaded to ImageKit when you click
                    Create Product.
                  </p>
                </div>

                <span className="text-xs font-semibold bg-black text-white px-3 py-1.5 rounded-full">
                  {imagePreviews.length} image
                  {imagePreviews.length > 1 ? "s" : ""}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {imagePreviews.map((image) => (
                  <div
                    key={image.id}
                    className="relative aspect-square rounded-xl overflow-hidden border border-gray-200 bg-white group"
                  >
                    <img
                      src={image.url}
                      alt={image.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />

                    {/* IMAGE NAME */}

                    <div className="absolute left-0 right-0 bottom-0 bg-black/60 px-2 py-2">
                      <p className="text-[11px] text-white truncate">
                        {image.name}
                      </p>
                    </div>

                    {/* REMOVE BUTTON */}

                    <button
                      type="button"
                      onClick={() => handleRemoveImage(image.id)}
                      disabled={loading || uploadingImages}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/80 text-white flex items-center justify-center hover:bg-black transition disabled:opacity-50"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ====================================
              OR
          ==================================== */}

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 border-t border-gray-200" />

            <span className="text-xs font-semibold text-gray-400">OR</span>

            <div className="flex-1 border-t border-gray-200" />
          </div>

          {/* ====================================
              MANUAL IMAGE URL
          ==================================== */}

          <div>
            <label className="block text-sm font-medium mb-2">Image URLs</label>

            <textarea
              name="images"
              value={form.images}
              onChange={handleChange}
              placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
              className="w-full border border-gray-200 rounded-xl p-3 h-24 outline-none focus:border-black transition"
            />

            <p className="mt-2 text-xs text-gray-400">
              Multiple URLs comma se separate karo.
            </p>
          </div>
        </section>

        {/* ======================================
            SIZES
        ====================================== */}

        <section>
          <h2 className="text-xl font-semibold mb-4">Available Sizes</h2>

          <div className="flex flex-wrap gap-3">
            {["S", "M", "L", "XL"].map((size) => (
              <button
                type="button"
                key={size}
                onClick={() => handleSizeChange(size)}
                className={`px-5 py-3 rounded-xl border transition ${
                  form.sizes.includes(size)
                    ? "bg-black text-white border-black"
                    : "bg-white hover:border-black"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </section>

        {/* ======================================
            COLORS
        ====================================== */}

        <section>
          <h2 className="text-xl font-semibold mb-4">Available Colors</h2>

          <div className="flex flex-wrap gap-3">
            {["Black", "White", "Red", "Blue", "Green"].map((color) => (
              <button
                type="button"
                key={color}
                onClick={() => handleColorChange(color)}
                className={`px-5 py-3 rounded-xl border transition ${
                  form.colors.includes(color)
                    ? "bg-black text-white border-black"
                    : "bg-white hover:border-black"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </section>

        {/* ======================================
            DESCRIPTION
        ====================================== */}

        <section>
          <h2 className="text-xl font-semibold mb-4">Description</h2>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe your product..."
            className="w-full border rounded-xl p-3 h-32 outline-none focus:border-black transition"
            required
          />
        </section>

        {/* ======================================
            SUBMIT
        ====================================== */}

        <div className="border-t pt-6 flex flex-col md:flex-row gap-3 justify-end">
          {/* CANCEL */}

          <button
            type="button"
            onClick={() => router.push("/seller/products")}
            disabled={loading || uploadingImages}
            className="px-6 py-3 border rounded-xl hover:bg-gray-50 disabled:opacity-50 transition"
          >
            Cancel
          </button>

          {/* CREATE */}

          <button
            type="submit"
            disabled={loading || uploadingImages}
            className="px-8 py-3 bg-black text-white rounded-xl disabled:opacity-50 flex items-center justify-center gap-2 hover:bg-gray-800 transition"
          >
            {uploadingImages ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Uploading Images...
              </>
            ) : loading ? (
              "Creating Product..."
            ) : (
              "Create Product"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
