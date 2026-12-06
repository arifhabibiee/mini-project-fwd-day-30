import { useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navLinkClass = ({ isActive }) =>
  `inline-flex min-h-11 items-center border-b-2 text-sm font-semibold transition-colors hover:text-accent focus-visible:outline-accent max-[769px]:w-full max-[769px]:rounded-sm max-[769px]:border-b-0 max-[769px]:px-3 ${
    isActive
      ? "border-accent text-white max-[769px]:bg-white/10 max-[769px]:text-accent"
      : "border-transparent text-white"
  }`;

function Header() {
  const { session, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    closeMenu();
    logout();
    navigate("/", { replace: true });
  }

  function handleKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
      menuButtonRef.current?.focus();
    }
  }

  return (
    <header id="top" className="bg-ink text-white" onKeyDown={handleKeyDown}>
      <div className="mx-auto flex min-h-19 max-w-330 flex-wrap items-center justify-between gap-4 px-10 py-3 max-[1020px]:px-6 max-[769px]:gap-3 max-[680px]:px-4.5">
        <Link
          to="/"
          onClick={closeMenu}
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

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="hidden size-11 cursor-pointer items-center justify-center rounded-sm transition-colors hover:bg-white/10 focus-visible:outline-accent max-[769px]:inline-flex"
        >
          <img
            src={
              menuOpen ? "/images/icons/close.svg" : "/images/icons/menu.svg"
            }
            alt=""
            className="size-6"
          />
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`ml-auto max-[769px]:ml-0 max-[769px]:w-full max-[769px]:border-t max-[769px]:border-white/15 max-[769px]:pt-3 ${
            menuOpen ? "max-[769px]:block" : "max-[769px]:hidden"
          }`}
        >
          <ul className="flex flex-wrap items-center justify-end gap-7 max-[769px]:flex-col max-[769px]:items-stretch max-[769px]:gap-1">
            <li>
              <NavLink to="/" end onClick={closeMenu} className={navLinkClass}>
                Catalog
              </NavLink>
            </li>

            <li>
              <Link
                to="/#categories"
                onClick={closeMenu}
                className="inline-flex min-h-11 items-center text-sm font-semibold transition-colors hover:text-accent focus-visible:outline-accent max-[769px]:w-full max-[769px]:px-3"
              >
                Categories
              </Link>
            </li>

            {session?.role === "seller" && (
              <>
                <li>
                  <NavLink
                    to="/manage-products"
                    onClick={closeMenu}
                    className={navLinkClass}
                  >
                    Manage Products
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/users"
                    onClick={closeMenu}
                    className={navLinkClass}
                  >
                    Users
                  </NavLink>
                </li>
              </>
            )}

            <li className="max-[769px]:mt-2">
              {session ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="min-h-11 cursor-pointer rounded bg-accent px-6 text-sm font-bold text-ink transition-colors hover:bg-accent-hover focus-visible:outline-accent max-[769px]:w-full"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="inline-flex min-h-11 items-center justify-center rounded bg-accent px-6 text-sm font-bold text-ink transition-colors hover:bg-accent-hover focus-visible:outline-accent max-[769px]:w-full"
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
