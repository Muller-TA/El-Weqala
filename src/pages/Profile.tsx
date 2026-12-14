import { useMe } from "../features/auth/hooks/useMe";
import AccountForm from "../components/AccountForm";
import { useDocumentTitle } from "../hook/useDocumentTitle";

export default function Profile() {
  const { data, isPending, error } = useMe();
  useDocumentTitle("My Account | ElWeqala");

  if (isPending) {
    return (
      <p className="mx-auto w-full max-w-3xl px-5 py-12 text-sm text-mute">
        Loading...
      </p>
    );
  }

  if (error) {
    return (
      <p className="mx-auto w-full max-w-3xl px-5 py-12 text-sm text-danger">
        We couldn't load your account. Try logging out and in again.
      </p>
    );
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-12">
      <h1 className="text-2xl font-semibold text-ink">My Account</h1>

      <div className="mt-6 flex items-center gap-4 rounded-ui border border-line p-5">
        <img
          src={data.image}
          alt={data.firstName}
          className="h-16 w-16 rounded-full bg-alt object-cover"
        />
        <div className="min-w-0">
          <p className="font-medium text-ink">
            {data.firstName} {data.lastName}
          </p>
          <p className="text-sm text-mute">@{data.username}</p>
        </div>
      </div>
      <dl className="mt-6 divide-y divide-line rounded-ui border border-line text-sm">
        <div className="p-5">
          <dt className="text-mute">Email</dt>
          <dd className="mt-1 break-all text-ink">{data.email}</dd>
        </div>
        <div className="p-5">
          <dt className="text-mute">Address</dt>
          <dd className="mt-1 text-ink">
            {data.address.address}, {data.address.city}, {data.address.country}
          </dd>
        </div>
      </dl>

      <AccountForm user={data} />
    </section>
  );
}
