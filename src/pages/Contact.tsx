import { ContactSchema, type ContactForm } from "../features/contact/schemas";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
const labelClass = "text-sm font-medium";
const fieldClass =
  "w-full rounded-ui border bg-alt px-4 py-3 text-sm outline-none transition placeholder:text-mute focus:border-accent";
const errorClass = "text-xs text-danger";
import { useDocumentTitle } from "../hook/useDocumentTitle";

export default function Contact() {
  useDocumentTitle("Contact | ElWeqala");
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(ContactSchema),
  });

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12">
      <div className="mx-auto max-w-xl">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-semibold tracking-tight">Contact us</h1>
          <p className="text-sm text-mute">
            Have a question or feedback? Send us a message. This is a demo form,
            so nothing is actually sent.
          </p>
        </div>
        {sent && (
          <p className="text-sm text-center mt-4 text-mute">
            Message has been sent succssfully
          </p>
        )}
        <form
          onSubmit={handleSubmit(() => {
            setSent(true);
            setTimeout(() => {
              setSent(false);
            }, 3000);
            reset();
          })}
          className="mt-8 flex flex-col gap-5 rounded-ui border border-line p-6 sm:p-8"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className={labelClass}>
              Name
            </label>
            <input
              type="text"
              id="name"
              autoComplete="name"
              placeholder="Your name"
              className={`${fieldClass} ${errors.name ? "border-danger" : "border-line"}`}
              {...register("name")}
            />
            {errors.name && <p className={errorClass}>{errors.name.message}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              type="email"
              id="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={`${fieldClass} ${errors.email ? "border-danger" : "border-line"}`}
              {...register("email")}
            />
            {errors.email && (
              <p className={errorClass}>{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className={labelClass}>
              Message
            </label>
            <textarea
              id="message"
              rows={6}
              placeholder="How can we help?"
              className={`${fieldClass} resize-none ${errors.message ? "border-danger" : "border-line"}`}
              {...register("message")}
            />
            {errors.message && (
              <p className={errorClass}>{errors.message.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Send message
          </button>
        </form>
      </div>
    </main>
  );
}
