// app/components/DetailCard.tsx
import { Product } from "../types/product";

interface DetailCardProps {
  product: Product;
}

export default function DetailCard({ product }: DetailCardProps) {
  return (
    <div className="max-w-4xl w-full bg-white shadow-xl rounded-2xl p-8 font-sans text-black">
      {/* Image */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-80 object-cover rounded-xl shadow-md"
      />

      {/* Title */}
      <h1 className="text-4xl font-bold mt-6 mb-4">{product.name}</h1>

      {/* Description */}
      <p className="text-lg mb-6">{product.description}</p>

      {/* Features */}
      {product.features && product.features.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">✨ Features</h2>
          <ul className="list-disc list-inside text-base">
            {product.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Nutrition Info */}
      {product.nutrition && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">🥗 Nutrition</h2>
          <ul className="list-disc list-inside text-base">
            <li>Calories: {product.nutrition.calories}</li>
            <li>Sugar: {product.nutrition.sugar}</li>
            <li>Protein: {product.nutrition.protein}</li>
          </ul>
        </div>
      )}

      {/* Traceability */}
      {product.traceability && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">🌍 Traceability</h2>
          <p>Origin: {product.traceability.origin}</p>
          <p>Harvest Date: {product.traceability.harvestDate}</p>
        </div>
      )}

      {/* Reviews */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">⭐ Reviews</h2>
          <div className="space-y-3">
            {product.reviews.map((review, index) => (
              <div
                key={index}
                className="p-4 bg-gray-100 rounded-xl shadow-sm"
              >
                <p className="font-semibold">{review.user}</p>
                <p className="text-base">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Price */}
      <div className="p-4 bg-yellow-50 rounded-xl shadow text-center">
        <h2 className="text-2xl font-semibold mb-2">💰 Price</h2>
        <p className="text-xl font-bold">{product.price}</p>
      </div>

      {/* Buy Button */}
      <button className="mt-6 w-full py-3 bg-yellow-500 text-white text-lg rounded-xl shadow hover:bg-yellow-600 transition">
        Buy Now
      </button>
    </div>
  );
}
