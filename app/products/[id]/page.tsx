import { notFound } from "next/navigation";
import rawProducts from "../../data/products.json";
import DetailCard from "../../components/DetailCard";
import { Product } from "../../types/product";

const products: Product[] = rawProducts as Product[];

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id.toString() === params.id);

  if (!product) {
    return notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-100 to-yellow-300 p-6 flex justify-center">
      <DetailCard product={product} />
    </main>
  );

}
