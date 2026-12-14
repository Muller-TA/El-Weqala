import { useProducts } from "../features/products/hooks/useProducts";
import ProductCard from "../features/products/components/ProductCard";
import { Link, useSearchParams } from "react-router";
import ProductCardSkeleton from "../features/products/components/ProductCardSkeleton";
import { useCartStore } from "../features/cart/store";
import { useWishlistStore } from "../features/wishlist/store";
import type { Product } from "../features/products/types";
import { useDocumentTitle } from "../hook/useDocumentTitle";

const LIMIT = 12;
const SORT_OPTIONS = [
  { value: "", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Top rated" },
  { value: "title-asc", label: "Name: A to Z" },
];
export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const sort = searchParams.get("sort") ?? "";
  const [sortBy = "", order = ""] = sort.split("-");
  const category = searchParams.get("category") ?? "";
  const page = Number(searchParams.get("page")) || 1;
  useDocumentTitle("Products | ElWeqala");
  const skip = (page - 1) * LIMIT;
  const { data, error, isPending, isPlaceholderData, refetch } = useProducts(
    LIMIT,
    skip,
    q,
    category,
    sortBy,
    order,
  );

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
  function handleSort(value: string) {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }
    params.delete("page");
    setSearchParams(params);
  }
  function goToPage(newPage: number) {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(newPage));
    setSearchParams(params);
  }
  if (isPending) {
    return (
      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {Array.from({ length: LIMIT }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </section>
    );
  }
  if (error) {
    return (
      <section className="mx-auto max-w-6xl px-5 py-16 text-center">
        <h2 className="text-xl font-semibold">Something went wrong</h2>
        <p className="mt-2 text-sm text-mute">
          We couldn't load the products. Please try again.
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-6 rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent"
        >
          Try again
        </button>
      </section>
    );
  }

  if (data.products.length === 0) {
    return (
      <section className="mx-auto max-w-6xl px-5 py-16 text-center">
        <h2 className="text-xl font-semibold">No products found</h2>
        <p className="mt-2 text-sm text-mute">
          Try a different search or category.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-ui border border-ink px-8 py-3 text-sm font-medium"
        >
          Clear filters
        </Link>
      </section>
    );
  }
  const totalPages = Math.ceil(data.total / LIMIT);

  return (
    <section className="mx-auto max-w-6xl px-5 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Products</h1>
          <p className="mt-1 text-sm text-mute">{data.total} results</p>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <label htmlFor="sort" className="text-mute">
            Sort by
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => handleSort(e.target.value)}
            className="cursor-pointer rounded-ui border border-line bg-bg px-3 py-2 outline-none focus:border-accent"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        className={`grid grid-cols-2 gap-5 transition-opacity lg:grid-cols-4 ${
          isPlaceholderData ? "opacity-50" : ""
        }`}
      >
        {data.products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            isWishlisted={wishlistItems.some((item) => item.id === product.id)}
            onToggleWishlist={toggleItem}
          />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-center gap-4">
        <button
          type="button"
          disabled={page <= 1 || isPlaceholderData}
          onClick={() => goToPage(page - 1)}
          className="cursor-pointer rounded-ui border border-line px-6 py-2.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <span className="text-sm text-mute">
          Page {page} of {totalPages}
        </span>

        <button
          type="button"
          disabled={page >= totalPages || isPlaceholderData}
          onClick={() => goToPage(page + 1)}
          className="cursor-pointer rounded-ui border border-line px-6 py-2.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </section>
  );
}
