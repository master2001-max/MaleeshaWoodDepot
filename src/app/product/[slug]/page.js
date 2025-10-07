import { notFound } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";

export default function ProductPage({ params }) {
  const { slug } = params;

  // Find the product by slug
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary/20 to-primary/5 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-black text-foreground-light dark:text-foreground-dark">
            {product.name}
          </h1>
          <p className="mt-3 text-lg text-muted-light dark:text-muted-dark">
            Premium quality wood product details
          </p>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Product Image */}
          <div className="md:w-1/2 rounded-xl overflow-hidden shadow-lg">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Product Info */}
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold text-foreground-light dark:text-foreground-dark">
              {product.name}
            </h2>
            <p className="text-muted-light dark:text-muted-dark text-lg">
              High-quality, durable {product.name.toLowerCase()} for premium
              construction and furniture needs.
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-card-light dark:bg-card-dark p-4 rounded-lg shadow-md">
                <p className="text-muted-light dark:text-muted-dark">Size</p>
                <p className="font-semibold">{product.size}</p>
              </div>
              <div className="bg-card-light dark:bg-card-dark p-4 rounded-lg shadow-md">
                <p className="text-muted-light dark:text-muted-dark">Length</p>
                <p className="font-semibold">{product.length}</p>
              </div>
              <div className="bg-card-light dark:bg-card-dark p-4 rounded-lg shadow-md">
                <p className="text-muted-light dark:text-muted-dark">Price</p>
                <p className="font-bold text-primary text-lg">
                  Rs. {product.price}
                </p>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-all">
                🛒 Add to Cart
              </button>
              <Link
                href="/catalog"
                className="px-6 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all"
              >
                ← Back to Catalog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
