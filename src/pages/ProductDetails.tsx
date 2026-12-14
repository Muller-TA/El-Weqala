import { useState } from "react";
import { useParams } from "react-router";
import ProductCard from "../features/products/components/ProductCard";
import { useProduct } from "../features/products/hooks/useProduct";
import { useRelatedProducts } from "../features/products/hooks/useRelatedProducts";
import { useCartStore } from "../features/cart/store";
import type { Product } from "../features/products/types";
import { useWishlistStore } from "../features/wishlist/store";
import { useDocumentTitle } from "../hook/useDocumentTitle";
export default function ProductDetails() {
  const { id } = useParams();
  return <ProductDetailsContent key={id} productId={Number(id)} />;
}

function ProductDetailsContent({ productId }: { productId: number }) {
  const { data, isPending, error } = useProduct(productId);
  useDocumentTitle(data ? `${data.title} | ElWeqala` : "ElWeqala");
  const { data: relatedData } = useRelatedProducts(data?.category);
  const [selected, setSelected] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const wishlistItems = useWishlistStore((s) => s.items);
  const toggleItem = useWishlistStore((s) => s.toggleItem);
  const addProductToCart = (product: Product, qty: number) => {
    const price = product.price * (1 - product.discountPercentage / 100);
    addItem({
      id: product.id,
      title: product.title,
      price: price,
      quantity: qty,
      thumbnail: product.thumbnail,
      stock: product.stock,
    });
  };

  const handleAddToCart = () => {
    if (!data) return;
    addProductToCart(data, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (Number.isNaN(productId)) {
    return (
      <p className="mx-auto w-full max-w-6xl px-5 py-12 text-sm text-danger">
        Product not found.
      </p>
    );
  }
  if (isPending) {
    return (
      <p className="mx-auto w-full max-w-6xl px-5 py-12 text-sm text-mute">
        Loading...
      </p>
    );
  }
  if (error) {
    return (
      <p className="mx-auto w-full max-w-6xl px-5 py-12 text-sm text-danger">
        Product not found or something went wrong.
      </p>
    );
  }

  const hasDiscount = data.discountPercentage > 0;
  const finalPrice = data.price * (1 - data.discountPercentage / 100);
  const filledStars = Math.round(data.rating);
  const mainImage = data.images[selected] ?? data.thumbnail;
  const inStock = data.stock > 0;
  const related =
    relatedData?.products
      .filter((product) => product.id !== data.id)
      .slice(0, 4) ?? [];

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12">
      <div className="grid gap-8 lg:grid-cols-[96px_1fr_1fr]">
        {/* thumbnails */}
        <div className="order-2 flex gap-3 lg:order-1 lg:flex-col">
          {data.images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelected(index)}
              className={`h-24 w-24 shrink-0 rounded-ui border bg-alt p-2 ${
                index === selected ? "border-accent" : "border-line"
              }`}
            >
              <img
                src={image}
                alt={`${data.title} ${index + 1}`}
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>

        <div className="order-1 flex h-96 items-center justify-center rounded-ui bg-alt p-6 lg:order-2 lg:h-112">
          <img
            src={mainImage}
            alt={data.title}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="order-3 space-y-5">
          <h1 className="text-2xl font-semibold tracking-tight">
            {data.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-tag">
              {"★".repeat(filledStars)}
              {"☆".repeat(5 - filledStars)}
            </span>
            <span className="text-mute">({data.reviews.length} Reviews)</span>
            <span className="text-mute">|</span>
            <span className={inStock ? "text-accent" : "text-danger"}>
              {data.availabilityStatus}
            </span>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-2xl font-medium text-accent">
              ${finalPrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-mute line-through">
                ${data.price.toFixed(2)}
              </span>
            )}
          </div>

          <p className="border-b border-line pb-5 text-sm leading-6">
            {data.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-ui border border-line">
              <button
                type="button"
                disabled={!inStock}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-10 w-10 text-lg disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-12 text-center text-sm">{quantity}</span>
              <button
                type="button"
                disabled={!inStock}
                onClick={() => setQuantity((q) => Math.min(data.stock, q + 1))}
                className="h-10 w-10 text-lg disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={!inStock}
              onClick={handleAddToCart}
              className="rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Add to cart
            </button>

            <button
              type="button"
              aria-label="Toggle wishlist"
              onClick={() => toggleItem(data)}
              className="h-10 w-10 rounded-ui border border-line text-lg"
            >
              {wishlistItems.some((item) => item.id === data.id) ? "♥" : "♡"}
            </button>
          </div>

          {added && (
            <p role="status" className="text-sm text-accent">
              Added to cart successfully!
            </p>
          )}

          <div className="divide-y divide-line rounded-ui border border-line text-sm">
            <div className="space-y-1 p-4">
              <p className="font-medium">Delivery</p>
              <p className="text-mute">{data.shippingInformation}</p>
            </div>
            <div className="space-y-1 p-4">
              <p className="font-medium">Returns</p>
              <p className="text-mute">{data.returnPolicy}</p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-semibold tracking-tight">
            Related Items
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {related.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistItems.some(
                  (item) => item.id === product.id,
                )}
                onToggleWishlist={toggleItem}
                onAddToCart={(p) => addProductToCart(p, 1)}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
