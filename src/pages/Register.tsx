import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema } from "../features/auth/schemas";
import type { RegisterForm } from "../features/auth/schemas";
import { Link, useNavigate } from "react-router";
import useRegister from "../features/auth/hooks/useRegister";
import { useDocumentTitle } from "../hook/useDocumentTitle";
const labelClass = "text-sm text-mute";
const inputClass =
  "border-b bg-transparent py-2 text-sm outline-none transition placeholder:text-mute focus:border-accent";
const errorClass = "text-xs text-danger";

export default function Register() {
  useDocumentTitle("Register | ElWeqala");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(RegisterSchema),
  });
  const { mutate, isPending, error } = useRegister();
  const navigate = useNavigate();
  return (
    <>
      <div className="mx-auto my-16 w-full max-w-md space-y-8 px-5">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Create an account
          </h1>
          <p className="text-sm text-mute">Enter your details below</p>
        </div>
        <form
          onSubmit={handleSubmit((data) => {
            mutate(data, {
              onSuccess: () =>
                navigate("/login", { state: { fromRegister: true } }),
            });
          })}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="firstName" className={labelClass}>
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              autoComplete="name"
              className={`${inputClass} ${errors.firstName ? "border-danger" : "border-line"}`}
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className={errorClass}>{errors.firstName.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="username" className={labelClass}>
              Username
            </label>
            <input
              type="text"
              id="username"
              autoComplete="username"
              className={`${inputClass} ${errors.username ? "border-danger" : "border-line"}`}
              {...register("username")}
            />
            {errors.username && (
              <p className={errorClass}>{errors.username.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              type="email"
              id="email"
              autoComplete="email"
              className={`${inputClass} ${errors.email ? "border-danger" : "border-line"}`}
              {...register("email")}
            />
            {errors.email && (
              <p className={errorClass}>{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className={labelClass}>
              Password
            </label>
            <input
              type="password"
              id="password"
              autoComplete="new-password"
              className={`${inputClass} ${errors.password ? "border-danger" : "border-line"}`}
              {...register("password")}
            />
            {errors.password && (
              <p className={errorClass}>{errors.password.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirmPassword" className={labelClass}>
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              autoComplete="new-password"
              className={`${inputClass} ${errors.confirmPassword ? "border-danger" : "border-line"}`}
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className={errorClass}>{errors.confirmPassword.message}</p>
            )}
          </div>
          {error && <p className={errorClass}>{error.message}</p>}
          <button
            type="submit"
            className="rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={isPending}
          >
            Register
          </button>
        </form>
        <span>
          Already have an account?{" "}
          <Link to="/login" className="text-accent underline">
            Login
          </Link>
        </span>
      </div>
    </>
  );
}
