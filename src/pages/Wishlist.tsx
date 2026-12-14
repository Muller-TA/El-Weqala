import { Link } from "react-router";
import { useCartStore } from "../features/cart/store";
import ProductCard from "../features/products/components/ProductCard";
import { useRelatedProducts } from "../features/products/hooks/useRelatedProducts";
import type { Product } from "../features/products/types";
import { useWishlistStore } from "../features/wishlist/store";
import { useDocumentTitle } from "../hook/useDocumentTitle";
export default function Wishlist() {
  const items = useWishlistStore((s) => s.items);
  const toggleItem = useWishlistStore((s) => s.toggleItem);
  const addItem = useCartStore((s) => s.addItem);
  const { data: relatedData } = useRelatedProducts(items[0]?.category);
  useDocumentTitle("Wishlist | ElWeqala");
  const handleAddToCart = (product: Product) => {
    const finalPrice = product.price * (1 - product.discountPercentage / 100);
    addItem({
      id: product.id,
      title: product.title,
      price: Number(finalPrice.toFixed(2)),
      quantity: 1,
      thumbnail: product.thumbnail,
      stock: product.stock,
    });
  };

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-20 text-center">
        <p className="mb-6 text-mute">Your wishlist is empty.</p>
        <Link
          to="/products"
          className="inline-block rounded-ui bg-accent px-6 py-3 text-onaccent"
        >
          Browse products
        </Link>
      </section>
    );
  }

  const justForYou =
    relatedData?.products
      .filter((product) => !items.some((item) => item.id === product.id))
      .slice(0, 4) ?? [];

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-8 text-xl text-ink">Wishlist ({items.length})</h1>

      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            isWishlisted
            onToggleWishlist={toggleItem}
          />
        ))}
      </div>

      {justForYou.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl font-semibold text-ink">Just For You</h2>
          <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {justForYou.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onToggleWishlist={toggleItem}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
