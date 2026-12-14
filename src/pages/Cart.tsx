import { Link } from "react-router";
import { useCartStore } from "../features/cart/store";
import { useDocumentTitle } from "../hook/useDocumentTitle";

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const increase = useCartStore((s) => s.increase);
  const decrease = useCartStore((s) => s.decrease);
  const clearCart = useCartStore((s) => s.clearCart);
  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  useDocumentTitle("Cart | ElWeqala");
  if (items.length === 0) {
    return (
      <section className="mx-auto w-full max-w-6xl px-5 py-16 text-center">
        <h1 className="text-xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-mute">
          Looks like you haven't added anything yet.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent"
        >
          Continue shopping
        </Link>
      </section>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-8 md:py-12">
      <div className="hidden grid-cols-4 items-center rounded-ui bg-bg px-6 py-5 text-sm shadow-sm md:grid">
        <span>Product</span>
        <span>Price</span>
        <span>Quantity</span>
        <span className="text-right">Subtotal</span>
      </div>

      <ul className="mt-4 space-y-4 md:mt-6 md:space-y-6">
        {items.map((item) => {
          const subtotal = item.price * item.quantity;

          return (
            <li
              key={item.id}
              className="flex flex-col gap-4 rounded-ui bg-bg p-4 text-sm shadow-sm md:grid md:grid-cols-4 md:items-center md:px-6 md:py-5"
            >
              {/* product */}
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-16 w-16 object-contain"
                  />
                  <button
                    type="button"
                    aria-label={`Remove ${item.title}`}
                    className="absolute -left-2 -top-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-danger text-xs text-onaccent"
                    onClick={() => removeItem(item.id)}
                  >
                    ×
                  </button>
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium">{item.title}</p>
                  <p className="mt-1 text-mute md:hidden">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>
              </div>

              {/* price (desktop only) */}
              <span className="hidden md:block">${item.price.toFixed(2)}</span>

              {/* quantity + subtotal */}
              <div className="flex items-center justify-between md:contents">
                <div className="flex w-fit items-center rounded-ui border border-line">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    className="h-9 w-9 cursor-pointer"
                    onClick={() => decrease(item.id)}
                  >
                    −
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    className="h-9 w-9 cursor-pointer"
                    onClick={() => increase(item.id)}
                  >
                    +
                  </button>
                </div>

                <span className="font-medium md:text-right md:font-normal">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 text-right">
        <button
          type="button"
          onClick={clearCart}
          className=" rounded-ui border border-red-600 px-8 py-3 text-center text-sm font-medium text-red-600 transition hover:brightness-125 "
        >
          Clear cart
        </button>
      </div>

      <div className="mt-6 flex items-center justify-between border-b border-line pb-4 text-base">
        <span className="text-mute">Total:</span>
        <span className="font-medium">${total.toFixed(2)}</span>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <Link
          to="/products"
          className="order-2 rounded-ui border border-accent px-8 py-3 text-center text-sm font-medium text-accent transition hover:brightness-125 sm:order-1"
        >
          Return to Shop
        </Link>
        <Link
          to="/checkout"
          className="order-1 rounded-ui bg-accent px-8 py-3 text-center text-sm font-medium text-onaccent transition hover:brightness-110 sm:order-2"
        >
          Proceed to Checkout
        </Link>
      </div>
    </main>
  );
}
