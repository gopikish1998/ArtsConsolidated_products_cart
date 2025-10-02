import Image from "next/image";
import Link from "next/link";

export type Product = {
  id: number;
  title: string;
  price: number;
  rating: number;
  thumbnail: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="border rounded-lg overflow-hidden hover:shadow transition bg-white"
    >
      <div className="relative aspect-[4/3]">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
      <div className="p-3 flex flex-col h-[100px]">
        <h3 
          className="font-medium text-gray-900 line-clamp-2 min-h-[2.5rem]" 
          title={product.title}
        >
          {product.title}
        </h3>
        <div className="mt-auto pt-2 text-sm flex items-center justify-between">
          <span className="font-semibold text-gray-900">${product.price}</span>
          <span className="text-yellow-600">★ {product.rating}</span>
        </div>
      </div>
    </Link>
  );
}
