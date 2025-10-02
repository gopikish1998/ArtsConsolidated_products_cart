import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  thumbnail: string;
  images: string[];
}

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}

type Props = {
  params: { id: string };
};

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params.id);
  const discountPrice = (
    product.price *
    (1 - product.discountPercentage / 100)
  ).toFixed(2);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.slice(0, 4).map((img, i) => (
              <div key={i} className="relative aspect-square bg-gray-100 rounded">
                <Image
                  src={img}
                  alt={`${product.title} - ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-semibold">${discountPrice}</span>
            {product.discountPercentage > 0 && (
              <>
                <span className="text-gray-500 line-through">
                  ${product.price.toFixed(2)}
                </span>
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-0.5 rounded">
                  {Math.round(product.discountPercentage)}% OFF
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-yellow-600">★ {product.rating}</span>
            <span className="text-gray-500 text-sm">
              (Based on 100+ reviews)
            </span>
          </div>
          <p className="text-gray-700">{product.description}</p>
          <div className="pt-4">
            <AddToCartButton
              product={{
                id: product.id,
                title: product.title,
                price: parseFloat(discountPrice),
                thumbnail: product.thumbnail,
              }}
              className="w-full py-3 text-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
