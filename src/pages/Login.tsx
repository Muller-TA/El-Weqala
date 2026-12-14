import { Link, useNavigate, useLocation } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema } from "../features/auth/schemas";
import type { LoginForm } from "../features/auth/schemas";
import { useLogin } from "../features/auth/hooks/useLogin";
import { useMe } from "../features/auth/hooks/useMe";
import { useDocumentTitle } from "../hook/useDocumentTitle";
const labelClass = "text-sm text-mute";
const inputClass =
  "border-b bg-transparent py-2 text-sm outline-none transition placeholder:text-mute focus:border-accent";
const errorClass = "text-xs text-danger";

export default function Login() {
  useDocumentTitle("Login | ElWeqala");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(LoginSchema),
  });
  const navigate = useNavigate();
  const location = useLocation();
  const { mutate, isPending, error, isError } = useLogin();
  const { data: meData, error: meError } = useMe();
  console.log(meData, meError);
  return (
    <>
      <div className="mx-auto my-16 w-full max-w-md space-y-8 px-5">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Login to your account
          </h1>
          <p className="text-sm text-mute">Enter your details below</p>
        </div>
        {location.state?.fromRegister && (
          <p>Account created (demo only): log in with a test account</p>
        )}
        <form
          onSubmit={handleSubmit((data) =>
            mutate(data, { onSuccess: () => navigate("/") }),
          )}
          className="flex flex-col gap-6"
        >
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
            <label htmlFor="password" className={labelClass}>
              Password
            </label>
            <input
              type="password"
              id="password"
              autoComplete="current-password"
              className={`${inputClass} ${errors.password ? "border-danger" : "border-line"}`}
              {...register("password")}
            />
            {errors.password && (
              <p className={errorClass}>{errors.password.message}</p>
            )}
          </div>
          <button
            type="submit"
            className="rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={isPending}
          >
            Login
          </button>
          {isError && <p className={errorClass}>{(error as Error).message}</p>}
        </form>
        <span>
          Don't have an account?{" "}
          <Link to="/signup" className="text-accent underline">
            Sign up
          </Link>
        </span>
      </div>
    </>
  );
}
