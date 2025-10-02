import ProductCard, { Product } from "@/components/ProductCard";

async function getProducts(): Promise<{ products: Product[] }> {
  const res = await fetch("https://dummyjson.com/products?limit=24", {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default async function Home() {
  const { products } = await getProducts();
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Products</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />)
        )}
      </div>
    </div>
  );
}
