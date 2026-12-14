import { Link } from "react-router";
import { useDocumentTitle } from "../hook/useDocumentTitle";
export default function OrderConfirmation() {
  useDocumentTitle("Order Confirmation | ElWeqala");
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-onaccent">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-8 w-8"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className="mt-6 text-2xl font-semibold tracking-tight">
        Order placed successfully
      </h1>
      <p className="mt-3 max-w-md text-sm text-mute">
        This is a demo store, so no real order or payment was made.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to="/products"
          className="rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent transition hover:brightness-110"
        >
          Continue Shopping
        </Link>
        <Link
          to="/"
          className="rounded-ui border border-line px-8 py-3 text-sm font-medium transition hover:border-accent"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
