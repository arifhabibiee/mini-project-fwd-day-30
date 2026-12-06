import { useCallback, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useRequest } from "../hooks/useRequest.js";
import { getUserById } from "../services/api.js";
import { fullName, initials } from "../utils/users.js";

function InfoPanel({ title, fields }) {
  return (
    <section className="min-w-0 rounded border border-line bg-white p-6 max-[680px]:p-4">
      <h2 className="mb-4 border-b border-line pb-4 text-xl font-bold">
        {title}
      </h2>

      <dl className="grid grid-cols-2 gap-5 max-[480px]:grid-cols-1">
        {fields.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm text-muted">{label}</dt>

            <dd className="mt-1 font-semibold wrap-break-word">
              {value === "" || value == null ? "—" : value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function UserDetail() {
  const { id } = useParams();
  const { session } = useAuth();

  const token = session?.token;

  const loadUser = useCallback(
    async (signal) => {
      if (!/^[1-9]\d*$/.test(id)) {
        return null;
      }

      return getUserById(id, token, signal);
    },
    [id, token],
  );

  const request = useRequest(loadUser);
  const user = request.data;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-330 px-10 py-10 max-[960px]:px-6 max-[680px]:px-4"
    >
      <Link
        to="/users"
        className="text-sm font-semibold text-brand hover:underline"
      >
        &lsaquo; Back to users
      </Link>

      {request.loading ? (
        <p role="status" className="py-16 text-center text-muted">
          Loading user profile...
        </p>
      ) : request.error ? (
        <div role="alert" className="py-16 text-center">
          <h1 className="text-2xl font-bold">Something went wrong</h1>

          <p className="mt-3 text-muted">{request.error}</p>

          <button
            type="button"
            onClick={request.retry}
            className="mt-5 min-h-11 cursor-pointer rounded bg-accent px-5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover"
          >
            Try again
          </button>
        </div>
      ) : !user ? (
        <div className="py-16 text-center">
          <h1 className="text-2xl font-bold">User not found</h1>

          <p className="mt-3 text-muted">
            The requested user could not be found.
          </p>

          <Link
            to="/users"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded bg-accent px-5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover"
          >
            Browse users
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <span
              aria-hidden="true"
              className="flex size-22 shrink-0 items-center justify-center rounded-full bg-accent/30 text-3xl font-bold text-brand"
            >
              {initials(user)}
            </span>

            <div className="min-w-0 flex-1">
              <p className="text-sm text-muted">User profile</p>

              <h1 className="mt-1 text-3xl font-bold capitalize wrap-break-word max-[680px]:text-2xl">
                {fullName(user)}
              </h1>

              <p className="mt-1 text-muted wrap-break-word">
                {user.username ? `@${user.username}` : "—"}
              </p>
            </div>

            <span className="rounded bg-accent/30 px-3 py-2 text-sm font-semibold text-brand">
              User #{user.id}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6 max-[680px]:grid-cols-1">
            <InfoPanel
              title="Personal information"
              fields={[
                ["First name", user.name.firstname],
                ["Last name", user.name.lastname],
                ["Email", user.email],
                ["Phone", user.phone],
              ]}
            />

            <InfoPanel
              title="Address"
              fields={[
                ["Street", user.address.street],
                ["Number", user.address.number],
                ["City", user.address.city],
                ["Postal code", user.address.zipcode],
              ]}
            />
          </div>
        </>
      )}
    </main>
  );
}

export default UserDetail;
