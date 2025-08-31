import Link from "next/link";
import { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-white shadow-lg rounded-2xl p-5 cursor-pointer hover:scale-105 transition-transform">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-cover rounded-lg"
        />
        <h2 className="text-xl text-black first-line:font-semibold mt-3">{product.name}</h2>
        <p className="text-gray-600">{product.description}</p>
        <p className="text-lg font-bold text-orange-600 mt-2">
          ${product.price}
        </p>
      </div>
    </Link>
  );
}
