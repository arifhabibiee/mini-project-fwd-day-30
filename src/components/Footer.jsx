import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const shopLinks = [
  { label: "All products", category: "" },
  { label: "Electronics", category: "electronics" },
  { label: "Jewelry", category: "jewelery" },
  { label: "Men's Clothing", category: "men's clothing" },
  { label: "Women's Clothing", category: "women's clothing" },
];

const socialIcons = [
  {
    name: "TikTok",
    icon: "/images/social/tiktok.svg",
    url: "https://www.tiktok.com/",
  },
  {
    name: "Instagram",
    icon: "/images/social/instagram.svg",
    url: "https://www.instagram.com/",
  },
  {
    name: "Facebook",
    icon: "/images/social/facebook.svg",
    url: "https://www.facebook.com/",
  },
  {
    name: "X",
    icon: "/images/social/x.svg",
    url: "https://x.com/",
  },
];

const footerLinkClass =
  "inline-flex min-h-8 items-center text-sm text-white/80 transition-colors hover:text-accent focus-visible:outline-accent max-[680px]:min-h-11";

function Footer() {
  const { session, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  function handleBackToTop() {
    document.querySelector("#top a")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-330 px-10 pt-9 pb-5 max-[960px]:px-6 max-[680px]:px-4.5">
        <div className="grid grid-cols-[1.5fr_1fr_0.8fr] gap-8 max-[680px]:grid-cols-1 max-[680px]:gap-6">
          <div>
            <Link to="/" className="inline-block focus-visible:outline-accent">
              <img
                src="/images/nexxa-logo-light.svg"
                alt="Nexxa"
                width="146"
                height="38"
                className="h-auto w-36.5"
              />
            </Link>

            <p className="mt-3 max-w-60 text-sm leading-relaxed text-white/80">
              Everyday essentials. Thoughtfully selected.
            </p>

            <ul aria-label="Social media" className="mt-4 flex flex-wrap gap-2">
              {socialIcons.map(({ name, icon, url }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${name} (opens in a new tab)`}
                    title={name}
                    className="group inline-flex size-9 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-accent hover:bg-accent focus-visible:outline-accent"
                  >
                    <img
                      src={icon}
                      alt=""
                      className="size-4 group-hover:invert"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Shop navigation">
            <h2 className="mb-2 text-sm font-bold">Shop</h2>

            <ul>
              {shopLinks.map(({ label, category }) => (
                <li key={label}>
                  <Link
                    to={{
                      pathname: "/",
                      search: category
                        ? `?${new URLSearchParams({ category })}`
                        : "",
                      hash: "#products",
                    }}
                    className={footerLinkClass}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account navigation">
            <h2 className="mb-2 text-sm font-bold">Account</h2>

            <ul>
              {session?.role === "seller" && (
                <>
                  <li>
                    <Link to="/manage-products" className={footerLinkClass}>
                      Manage Products
                    </Link>
                  </li>

                  <li>
                    <Link to="/users" className={footerLinkClass}>
                      Users
                    </Link>
                  </li>
                </>
              )}

              {session ? (
                <li>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className={`${footerLinkClass} cursor-pointer`}
                  >
                    Logout
                  </button>
                </li>
              ) : (
                <>
                  <li>
                    <Link to="/login" className={footerLinkClass}>
                      Login
                    </Link>
                  </li>

                  <li>
                    <Link to="/register" className={footerLinkClass}>
                      Register
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </nav>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/25 pt-3">
          <p className="text-xs text-white/80">
            © {new Date().getFullYear()} Nexxa. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-xs font-semibold text-white/80 transition-colors hover:text-accent focus-visible:outline-accent"
          >
            Back to top
            <img src="/images/icons/arrow-up.svg" alt="" className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
