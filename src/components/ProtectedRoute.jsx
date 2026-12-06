import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { sessionAllowed } from "../utils/auth.js";

function ProtectedRoute({ children, role }) {
  const { session } = useAuth();
  const location = useLocation();

  if (!sessionAllowed(session)) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!sessionAllowed(session, role)) {
    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-330 px-10 py-20 text-center max-[680px]:px-4"
      >
        <h1 className="text-3xl font-bold">Access restricted</h1>

        <p className="mt-3 text-muted">
          You do not have permission to access this page.
        </p>

        <Link
          to="/"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded bg-accent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover"
        >
          Back to catalog
        </Link>
      </main>
    );
  }

  return children;
}

export default ProtectedRoute;
