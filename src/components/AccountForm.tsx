import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { accountSchema, type AccountValues } from "../features/auth/schemas";
import type { Me } from "../features/auth/types";

const fields: { name: keyof AccountValues; label: string }[] = [
  { name: "firstName", label: "First name" },
  { name: "lastName", label: "Last name" },
  { name: "email", label: "Email" },
  { name: "address", label: "Address" },
  { name: "city", label: "City" },
  { name: "country", label: "Country" },
];

export default function AccountForm({ user }: { user: Me }) {
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccountValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      address: user.address.address,
      city: user.address.city,
      country: user.address.country,
    },
  });

  const onSubmit = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mt-6 rounded-ui border border-line p-5"
    >
      <h2 className="font-medium text-ink">Edit profile</h2>
      <p className="mt-1 text-xs text-mute">
        Demo only: changes are not saved.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="block text-sm text-mute">
            {field.label}
            <input
              {...register(field.name)}
              className="mt-1 w-full rounded-ui bg-alt px-4 py-2 text-ink outline-none"
            />
            {errors[field.name] && (
              <span className="mt-1 block text-xs text-danger">
                {errors[field.name]?.message}
              </span>
            )}
          </label>
        ))}
      </div>

      <button
        type="submit"
        className="mt-5 rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent"
      >
        Save changes
      </button>

      {saved && (
        <p role="status" className="mt-3 text-sm text-accent">
          Looks good! (simulated save)
        </p>
      )}
    </form>
  );
}
