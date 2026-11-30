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
    <main className="mx-auto min-h-[65vh] max-w-330 px-10 py-10 max-[1020px]:px-6 max-[680px]:px-4.5">
      <Link
        to="/"
        className="mb-8 inline-block text-sm font-semibold text-brand hover:underline"
      >
        &larr; Back to catalog
      </Link>

      {loading ? (
        <p role="status" className="py-16 text-center text-muted">
          Loading product...
        </p>
      ) : error ? (
        <p role="alert" className="py-16 text-center text-red-600">
          {error}
        </p>
      ) : !product ? (
        <p className="py-16 text-center font-semibold">Product not found.</p>
      ) : (
        <section className="grid grid-cols-2 items-start gap-10 max-[680px]:grid-cols-1 max-[680px]:gap-6">
          <div className="rounded-xl border border-line bg-white p-10">
            <img
              src={product.image}
              alt={product.title}
              className="aspect-square w-full object-contain"
            />
          </div>

          <div className="min-w-0">
            <p className="mb-3 text-sm font-semibold capitalize text-brand">
              {product.category}
            </p>

            <h1 className="mb-5 text-3xl font-bold leading-tight max-[680px]:text-2xl">
              {product.title}
            </h1>

            <ProductRating
              rating={product.rating.rate}
              reviews={product.rating.count}
            />

            <p className="my-6 text-3xl font-semibold">
              ${product.price.toFixed(2)}
            </p>

            <div className="border-t border-line pt-6">
              <h2 className="mb-3 text-lg font-bold">Product description</h2>

              <p className="leading-relaxed text-muted">
                {product.description}
              </p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default ProductDetail;
