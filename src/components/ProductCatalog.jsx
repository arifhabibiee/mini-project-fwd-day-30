import ProductCard from "./ProductCard.jsx";
import Pagination from "./Pagination.jsx";

function ProductCatalog({
  products,
  totalProducts,
  productsPerPage,
  search,
  onSearchChange,
  currentPage,
  onPageChange,
  selectedCategory,
  loading,
  error,
  onRetry,
}) {
  const totalPages = Math.ceil(totalProducts / productsPerPage);

  const page = Math.max(1, Math.min(currentPage, totalPages || 1));

  const startIndex = (page - 1) * productsPerPage;
  const endIndex = Math.min(startIndex + productsPerPage, products.length);

  const visibleProducts = products.slice(startIndex, endIndex);

  const heading =
    selectedCategory === "All Products"
      ? "Products"
      : selectedCategory === "jewelery"
        ? "Jewelry"
        : selectedCategory;

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="min-w-0"
    >
      <div className="mb-4.5 flex items-end justify-between gap-4.5 max-[680px]:flex-col max-[680px]:items-stretch max-[680px]:gap-3">
        <div className="min-w-0">
          <h2
            id="products-heading"
            className="text-2xl leading-tight font-bold capitalize max-[680px]:text-xl"
          >
            {heading}
          </h2>

          <p role="status" className="mt-1.5 text-[13px] text-muted">
            {loading
              ? "Loading products..."
              : error
                ? "Products unavailable"
                : `${totalProducts} ${
                    totalProducts === 1 ? "product" : "products"
                  }`}
          </p>
        </div>

        <div className="w-[44%] min-w-0 max-w-85 max-[680px]:w-full max-[680px]:max-w-none">
          <label
            htmlFor="product-search"
            className="mb-2 block text-sm font-bold"
          >
            Search catalog
          </label>

          <div className="flex min-h-11 items-center gap-2.25 rounded-[5px] border border-line bg-white px-3.25 text-muted focus-within:outline-2 focus-within:outline-brand">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>

            <input
              id="product-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search products"
              className="h-10.5 w-full min-w-0 border-0 bg-transparent text-base text-ink outline-none placeholder:text-muted"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-45 items-center justify-center rounded-sm border border-line bg-white p-5">
          <p className="text-sm text-muted">Loading products...</p>
        </div>
      ) : error ? (
        <div className="flex min-h-45 flex-col items-center justify-center gap-4 rounded-sm border border-line bg-white p-5 text-center">
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>

          <button
            type="button"
            onClick={onRetry}
            className="min-h-11 cursor-pointer rounded bg-accent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover"
          >
            Try again
          </button>
        </div>
      ) : visibleProducts.length === 0 ? (
        <div className="flex min-h-45 flex-col items-center justify-center gap-3 rounded-sm border border-line bg-white p-5 text-center">
          <p className="font-semibold">No products found.</p>
          <p className="text-sm text-muted">Try another search or category.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-x-4 gap-y-5 max-[960px]:grid-cols-2 max-[960px]:gap-3.5 max-[680px]:gap-x-2.5 max-[680px]:gap-y-3 max-[350px]:grid-cols-1">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-6.5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[13px] text-muted">
              Showing {startIndex + 1}–{endIndex} of {totalProducts} products
            </p>

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={onPageChange}
            />
          </div>
        </>
      )}
    </section>
  );
}

export default ProductCatalog;
