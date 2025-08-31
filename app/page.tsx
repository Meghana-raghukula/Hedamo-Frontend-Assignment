import Link from "next/link";
import rawProducts from "./data/products.json";
import ProductCard from "./components/ProductCard";
import { Product } from "./types/product";

// Cast JSON to Product[]
const products: Product[] = rawProducts as Product[];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-yellow-100 to-orange-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-10 text-orange-700">
        Hedamo Product Showcase
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </main>
  );
}
