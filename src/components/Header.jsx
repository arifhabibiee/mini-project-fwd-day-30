import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Header() {
  const { session, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <header id="top" className="bg-ink text-white">
      <div className="mx-auto flex min-h-19 max-w-330 flex-wrap items-center justify-between gap-4 px-10 py-3 max-[1020px]:px-6 max-[680px]:px-4.5">
        <Link
          to="/"
          aria-label="Nexxa home"
          className="inline-flex shrink-0 items-center focus-visible:outline-accent"
        >
          <img
            src="/images/nexxa-logo-light.svg"
            alt="Nexxa"
            width="146"
            height="38"
            className="h-auto w-36.5 max-[680px]:w-25.5"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="ml-auto max-[420px]:ml-0 max-[420px]:w-full"
        >
          <ul className="flex flex-wrap items-center justify-end gap-7 max-[680px]:gap-3 max-[420px]:justify-between">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `inline-flex min-h-11 items-center border-b-2 text-sm font-semibold transition-colors hover:text-accent focus-visible:outline-accent ${
                    isActive
                      ? "border-accent text-white"
                      : "border-transparent text-white"
                  }`
                }
              >
                Catalog
              </NavLink>
            </li>

            <li>
              <Link
                to="/#categories"
                className="inline-flex min-h-11 items-center text-sm font-semibold transition-colors hover:text-accent focus-visible:outline-accent"
              >
                Categories
              </Link>
            </li>

            {session?.role === "seller" && (
              <li>
                <NavLink
                  to="/manage-products"
                  className={({ isActive }) =>
                    `inline-flex min-h-11 items-center border-b-2 text-sm font-semibold transition-colors hover:text-accent focus-visible:outline-accent ${
                      isActive
                        ? "border-accent text-white"
                        : "border-transparent text-white"
                    }`
                  }
                >
                  Manage Products
                </NavLink>
              </li>
            )}

            {session?.role === "seller" && (
              <li>
                <NavLink
                  to="/users"
                  className={({ isActive }) =>
                    `inline-flex min-h-11 items-center border-b-2 text-sm font-semibold transition-colors hover:text-accent focus-visible:outline-accent ${
                      isActive
                        ? "border-accent text-white"
                        : "border-transparent text-white"
                    }`
                  }
                >
                  Users
                </NavLink>
              </li>
            )}

            <li>
              {session ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="min-h-11 cursor-pointer rounded bg-accent px-6 text-sm font-bold text-ink transition-colors hover:bg-accent-hover focus-visible:outline-accent max-[680px]:px-4"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex min-h-11 items-center justify-center rounded bg-accent px-6 text-sm font-bold text-ink transition-colors hover:bg-accent-hover focus-visible:outline-accent max-[680px]:px-4"
                >
                  Login
                </Link>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
