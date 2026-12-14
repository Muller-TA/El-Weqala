import { Link } from "react-router";
import { useDocumentTitle } from "../hook/useDocumentTitle";
export default function NotFound() {
  useDocumentTitle("NotFound | ElWeqala");
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 py-24 text-center">
      <p className="text-8xl font-semibold tracking-tight text-accent sm:text-9xl">
        404
      </p>

      <h1 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
        Page not found
      </h1>

      <p className="mt-3 max-w-md text-sm text-mute">
        The page you are looking for doesn't exist or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-8 rounded-ui bg-accent px-8 py-3 text-sm font-medium text-onaccent transition hover:brightness-110"
      >
        Back to home page
      </Link>
    </section>
  );
}
