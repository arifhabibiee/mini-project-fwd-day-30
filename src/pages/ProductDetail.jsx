import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import ProductRating from "../components/ProductRating.jsx";
import { getProductById } from "../services/api.js";

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch product details
  useEffect(() => {
    let active = true;

    window.scrollTo(0, 0);

    async function loadProduct() {
      setLoading(true);
      setError("");
      setProduct(null);

      try {
        if (!/^[1-9]\d*$/.test(id)) {
          return;
        }

        const data = await getProductById(id);

        if (active) {
          setProduct(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      active = false;
    };
  }, [id]);

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-330 px-10 pt-7 pb-14 max-[960px]:px-6 max-[680px]:px-4">
      <Link
        to="/"
        className="mb-6 inline-flex min-h-8 items-center text-sm font-bold text-brand hover:underline"
      >
        &lsaquo; Back to catalog
      </Link>

      {loading ? (
        <p role="status" className="py-16 text-center text-muted">
          Loading product...
        </p>
      ) : error ? (
        <p role="alert" className="py-16 text-center text-red-700">
          {error}
        </p>
      ) : !product ? (
        <p className="py-16 text-center font-semibold">Product not found.</p>
      ) : (
        <section className="grid grid-cols-2 items-start gap-12 max-[960px]:gap-6 max-[680px]:grid-cols-1">
          <div className="flex aspect-[1.08] items-center justify-center overflow-hidden rounded-[5px] border border-line bg-white p-12 max-[960px]:p-6 max-[680px]:max-h-110">
            <img
              src={product.image}
              alt={product.title}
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
