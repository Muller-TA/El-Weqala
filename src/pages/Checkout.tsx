import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import {
  CheckoutSchema,
  type CheckoutForm,
} from "../features/checkout/schemas";
import { useCartStore } from "../features/cart/store";
import VisaIcon from "../assets/visa-svg.svg";
import MastercardIcon from "../assets/mastercard-svg.svg";
import { useDocumentTitle } from "../hook/useDocumentTitle";

const labelClass = "text-sm font-medium";
const fieldClass =
  "w-full rounded-ui border bg-alt px-4 py-3 text-sm outline-none transition placeholder:text-mute focus:border-accent";
const errorClass = "text-xs text-danger";
export default function Checkout() {
  useDocumentTitle("Checkout | ElWeqala");
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(CheckoutSchema),
    defaultValues: {
      paymentMethod: "cod",
    },
  });
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const onSubmit = () => {
    navigate("/confirmation");
    clearCart();
  };
  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  if (items.length === 0) {
    return (
      <section className="mx-auto w-full max-w-6xl px-5 py-16 text-center">
        <h1 className="text-xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-mute">
          Add something to your cart before checking out.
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
    <main className="mx-auto w-full max-w-6xl px-5 py-12">
      <h2 className="text-2xl font-semibold tracking-tight">Billing Details</h2>
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 grid gap-12 md:grid-cols-2"
      >
        <div className="space-y-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="firstName" className={labelClass}>
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              autoComplete="given-name"
              className={`${fieldClass} ${errors.firstName ? "border-danger" : "border-line"}`}
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className={errorClass}>{errors.firstName.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="companyName" className={labelClass}>
              Company Name <span className="text-mute">(optional)</span>
            </label>
            <input
              id="companyName"
              type="text"
              autoComplete="organization"
              className={`${fieldClass} border-line`}
              {...register("companyName")}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="streetAddress" className={labelClass}>
              Street Address
            </label>
            <input
              id="streetAddress"
              type="text"
              autoComplete="street-address"
              className={`${fieldClass} ${errors.streetAddress ? "border-danger" : "border-line"}`}
              {...register("streetAddress")}
            />
            {errors.streetAddress && (
              <p className={errorClass}>{errors.streetAddress.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="apartment" className={labelClass}>
              Apartment, floor, etc.{" "}
              <span className="text-mute">(optional)</span>
            </label>
            <input
              id="apartment"
              type="text"
              autoComplete="address-line2"
              className={`${fieldClass} border-line`}
              {...register("apartment")}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="city" className={labelClass}>
              Town/City
            </label>
            <input
              id="city"
              type="text"
              autoComplete="address-level2"
              className={`${fieldClass} ${errors.city ? "border-danger" : "border-line"}`}
              {...register("city")}
            />
            {errors.city && <p className={errorClass}>{errors.city.message}</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className={labelClass}>
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              className={`${fieldClass} ${errors.phone ? "border-danger" : "border-line"}`}
              {...register("phone")}
            />
            {errors.phone && (
              <p className={errorClass}>{errors.phone.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className={labelClass}>
              Email Address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className={`${fieldClass} ${errors.email ? "border-danger" : "border-line"}`}
              {...register("email")}
            />
            {errors.email && (
              <p className={errorClass}>{errors.email.message}</p>
            )}
          </div>
        </div>
        <div className="space-y-6">
          <ul className="space-y-4">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-4 text-sm"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-12 w-12 object-contain"
                  />
                  <span className="truncate">
                    {item.title} × {item.quantity}
                  </span>
                </div>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-line pb-3">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-b border-line pb-3">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  value="bank"
                  className="accent-accent"
                  {...register("paymentMethod")}
                />
                Bank
                <span className="text-xs text-mute">
                  (demo, no real payment)
                </span>
              </label>
              <div className="flex shrink-0 items-center gap-2">
                <img src={VisaIcon} alt="Visa" className="h-6 w-auto" />
                <img
                  src={MastercardIcon}
                  alt="Mastercard"
                  className="h-6 w-auto"
                />
              </div>
            </div>
            <label className="flex items-center gap-3">
              <input
                type="radio"
                value="cod"
                className="accent-accent"
                {...register("paymentMethod")}
              />
              Cash on delivery
            </label>
          </div>
          <button
            type="submit"
            className="rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent transition hover:brightness-110"
          >
            Place Order
          </button>
        </div>
      </form>
    </main>
  );
}
