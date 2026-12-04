import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-330 px-10 pt-7 pb-5 max-[960px]:px-6 max-[680px]:px-4">
        <div className="grid grid-cols-[1.6fr_1fr] gap-6 max-[680px]:grid-cols-2 max-[350px]:grid-cols-1">
          <div>
            <Link to="/" className="inline-block focus-visible:outline-accent">
              <img
                src="/images/nexxa-logo-light.svg"
                alt="Nexxa"
                width="136"
                height="35"
                className="h-auto w-34"
              />
            </Link>

            <p className="mt-2 text-[13px] leading-relaxed text-white/85">
              A marketplace for everyday products.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="mb-2 text-[13px] font-bold">Catalog</h2>

            <ul className="grid gap-1.5 text-[13px]">
              <li>
                <Link
                  to="/#products"
                  className="hover:underline focus-visible:outline-accent"
                >
                  All products
                </Link>
              </li>

              <li>
                <Link
                  to="/#categories"
                  className="hover:underline focus-visible:outline-accent"
                >
                  Categories
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-5 border-t border-white/30 pt-3.25 text-center text-[11px] text-white/85">
          © 2026 Nexxa. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
