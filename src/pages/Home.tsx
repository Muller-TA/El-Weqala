import { Link } from "react-router";
import { useProducts } from "../features/products/hooks/useProducts";
import { useTopRatedProduct } from "../features/products/hooks/useTopRatedProduct";
import ProductCard from "../features/products/components/ProductCard";
import ProductCardSkeleton from "../features/products/components/ProductCardSkeleton";
import { useCartStore } from "../features/cart/store";
import { useWishlistStore } from "../features/wishlist/store";
import type { Product } from "../features/products/types";

const categories = [
  { slug: "beauty", name: "Beauty" },
  { slug: "fragrances", name: "Fragrances" },
  { slug: "furniture", name: "Furniture" },
  { slug: "groceries", name: "Groceries" },
  { slug: "laptops", name: "Laptops" },
  { slug: "smartphones", name: "Smartphones" },
  { slug: "mens-shirts", name: "Men's Shirts" },
  { slug: "womens-dresses", name: "Women's Dresses" },
];
import { useDocumentTitle } from "../hook/useDocumentTitle";

export default function Home() {
  useDocumentTitle("Home | ElWeqala");
  const { data, isPending, error } = useProducts(
    8,
    0,
    "",
    "",
    "rating",
    "desc",
  );
  const { data: topRatedData } = useTopRatedProduct();
  const topProduct = topRatedData?.products[0];

  const addItem = useCartStore((s) => s.addItem);
  const toggleItem = useWishlistStore((s) => s.toggleItem);
  const wishlistItems = useWishlistStore((s) => s.items);

  const handleAddToCart = (product: Product) => {
    const finalPrice = product.price * (1 - product.discountPercentage / 100);
    addItem({
      id: product.id,
      title: product.title,
      price: finalPrice,
      quantity: 1,
      thumbnail: product.thumbnail,
      stock: product.stock,
    });
  };

  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-5 py-8">
      <section className="grid gap-6 md:grid-cols-[220px_1fr]">
        <ul className="hidden space-y-3 border-r border-line pr-4 text-sm md:block">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                to={`/products?category=${category.slug}`}
                className="text-mute transition hover:text-ink"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="grid items-center gap-8 rounded-ui bg-bar p-8 text-onbar md:grid-cols-2 md:p-12">
          <div className="space-y-4">
            <p className="text-sm opacity-80">Welcome to ElWeqala</p>
            <h1 className="max-w-xs text-3xl font-semibold leading-tight md:text-4xl">
              Find what you need in one place
            </h1>
            <Link
              to="/products"
              className="inline-block w-fit rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent transition hover:brightness-110"
            >
              Shop now
            </Link>
          </div>

          {topProduct && (
            <Link
              to={`/products/${topProduct.id}`}
              className="flex flex-col items-center gap-3 text-center"
            >
              <span className="rounded-ui bg-tag px-3 py-1 text-xs font-medium text-ontag">
                Top rated
              </span>
              <img
                src={topProduct.thumbnail}
                alt={topProduct.title}
                className="h-48 w-48 object-contain"
              />
              <span className="text-sm font-medium">{topProduct.title}</span>
              <span className="text-xs">
                <span className="text-tag">★</span> {topProduct.rating}
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* Browse by category */}
      <section className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-9 w-4 rounded-sm bg-accent" />
            <span className="text-sm font-semibold text-accent">
              Categories
            </span>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight">
            Browse by Category
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/products?category=${category.slug}`}
              className="rounded-ui border border-line px-4 py-8 text-center text-sm font-medium transition hover:bg-accent hover:text-onaccent"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Our products */}
      <section className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-9 w-4 rounded-sm bg-accent" />
            <span className="text-sm font-semibold text-accent">
              Our Products
            </span>
          </div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold tracking-tight">
              Explore our products
            </h2>
            <Link
              to="/products"
              className="rounded-ui bg-accent px-6 py-2.5 text-sm font-medium text-onaccent transition hover:brightness-110"
            >
              View all
            </Link>
          </div>
        </div>

        {error ? (
          <p className="text-sm text-danger">
            We couldn't load the products. Please try again.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {isPending
              ? Array.from({ length: 8 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))
              : data.products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    isWishlisted={wishlistItems.some(
                      (item) => item.id === product.id,
                    )}
                    onToggleWishlist={toggleItem}
                  />
                ))}
          </div>
        )}
      </section>
    </main>
  );
}
