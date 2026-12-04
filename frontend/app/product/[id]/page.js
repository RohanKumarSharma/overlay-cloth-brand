import { getSingleProduct } from "@/services/productApi";
import AddCart from "@/components/AddCart";
import ReviewSection from "@/app/product/ReviewSection";

export default async function ProductDetail({ params }) {
  const { id } = await params;

  const data = await getSingleProduct(id);

  const product = data.product;

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid md:grid-cols-2 gap-10">

        {/* Image */}
        <div>
          <img
            src={product.images?.[0] || "https://via.placeholder.com/500"}
            alt={product.name}
            className="w-full h-[500px] object-cover rounded-2xl"
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-4xl font-bold">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mt-5">
            <p className="text-3xl font-bold">
              ₹{product.price}
            </p>

            <p className="line-through text-gray-400">
              ₹{product.originalPrice}
            </p>
          </div>

          <p className="mt-2 text-green-600 font-semibold">
            {product.discount}% OFF
          </p>

          <p className="mt-6 text-gray-600 leading-7">
            {product.description}
          </p>

          {/* Add Cart */}
          <AddCart product={product} />
        </div>
      </div>

      {/* Reviews */}
      <ReviewSection productId={product._id} />
    </main>
  );
}