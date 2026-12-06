import { useCallback, useEffect } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import ProductRating from "../components/ProductRating.jsx";
import ProductImage from "../components/ProductImage.jsx";
import { getProductById } from "../services/api.js";
import { useRequest } from "../hooks/useRequest.js";

function ProductDetail() {
  const { id } = useParams();
  const { state } = useLocation();

  const catalogSearch =
    typeof state?.catalogSearch === "string" ? state.catalogSearch : "";

  const loadProduct = useCallback(
    async (signal) => {
      if (!/^[1-9]\d*$/.test(id)) {
        return null;
      }

      return getProductById(id, signal);
    },
    [id],
  );

  const { data: product, loading, error, retry } = useRequest(loadProduct);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto min-h-[65vh] w-full max-w-330 px-10 pt-7 pb-14 max-[960px]:px-6 max-[680px]:px-4"
    >
      <Link
        to={{
          pathname: "/",
          search: catalogSearch,
        }}
        className="mb-6 inline-flex min-h-8 items-center text-sm font-bold text-brand hover:underline"
      >
        &lsaquo; Back to catalog
      </Link>

      {loading ? (
        <p role="status" className="py-16 text-center text-muted">
          Loading product...
        </p>
      ) : error ? (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <p role="alert" className="text-red-700">
            {error}
          </p>

          <button
            type="button"
            onClick={retry}
            className="min-h-11 cursor-pointer rounded bg-accent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover"
          >
            Try again
          </button>
        </div>
      ) : !product ? (
        <p className="py-16 text-center font-semibold">Product not found.</p>
      ) : (
        <section className="grid grid-cols-2 items-start gap-12 max-[960px]:gap-6 max-[680px]:grid-cols-1">
          <div className="flex aspect-[1.08] items-center justify-center overflow-hidden rounded-[5px] border border-line bg-white p-12 max-[960px]:p-6 max-[680px]:max-h-110">
            <ProductImage
              src={product.image}
              alt={product.title}
              loading="eager"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="min-w-0">
            <p className="text-xs capitalize text-muted">
              {product.category === "jewelery" ? "Jewelry" : product.category}
            </p>

            <h1 className="mt-2 mb-5 text-[clamp(28px,3vw,44px)] leading-[1.1] font-bold wrap-break-word">
              {product.title}
            </h1>

            <ProductRating
              rating={product.rating?.rate}
              reviews={product.rating?.count}
            />

            <p className="mt-5 mb-6 text-3xl font-bold">
              ${product.price.toFixed(2)}
            </p>

            <div className="border-t border-line pt-5">
              <h2 className="mb-4 text-[22px] font-bold">
                Product description
              </h2>

              <p className="max-w-[60ch] leading-relaxed wrap-break-word text-muted">
                {product.description || "No description available."}
              </p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default ProductDetail;
