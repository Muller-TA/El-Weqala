import { Link } from "react-router";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}: ProductCardProps) {
  const hasDiscount = product.discountPercentage >= 1;
  const finalPrice = product.price * (1 - product.discountPercentage / 100);
  const stars = Math.round(product.rating);

  return (
    <article className="group space-y-3">
      <Link to={`/products/${product.id}`} className="block space-y-3">
        <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-ui bg-alt">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-contain p-4"
          />

          {hasDiscount && (
            <span className="absolute left-3 top-3 rounded-ui bg-accent px-3 py-1 text-xs text-onaccent">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}

          <button
            type="button"
            aria-label="Toggle wishlist"
            onClick={(e) => {
              e.preventDefault();
              onToggleWishlist?.(product);
            }}
            className={`absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-bg text-sm ${
              isWishlisted ? "text-accent" : "text-ink"
            }`}
          >
            {isWishlisted ? "♥" : "♡"}
          </button>
          <button
            type="button"
            disabled={product.stock === 0}
            onClick={(e) => {
              e.preventDefault();
              onAddToCart?.(product);
            }}
            className="absolute cursor-pointer inset-x-0 bottom-0 bg-bar py-2 text-sm text-onbar transition focus:opacity-100 disabled:cursor-not-allowed disabled:opacity-40 md:opacity-0 md:group-hover:opacity-100"
          >
            Add to cart
          </button>
        </div>

        <h3 className="truncate text-sm font-medium">{product.title}</h3>

        <p className="text-sm">
          <span className="font-medium text-accent">
            ${finalPrice.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="ml-2 text-mute line-through">
              ${product.price.toFixed(2)}
            </span>
          )}
        </p>

        <p className="text-xs text-mute">
          <span className="text-tag">
            {"★".repeat(stars)}
            {"☆".repeat(5 - stars)}
          </span>{" "}
          ({product.rating.toFixed(1)})
        </p>
      </Link>
    </article>
  );
}
