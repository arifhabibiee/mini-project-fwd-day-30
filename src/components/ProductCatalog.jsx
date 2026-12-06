import ProductCard from "./ProductCard.jsx";
import Pagination from "./Pagination.jsx";

const catalogGridClass =
  "grid grid-cols-3 gap-x-4 gap-y-5 max-[960px]:grid-cols-2 max-[960px]:gap-3.5 max-[680px]:gap-x-2.5 max-[680px]:gap-y-3 max-[350px]:grid-cols-1";

function ProductCardSkeleton() {
  return (
    <div className="flex min-w-0 flex-col rounded-sm border border-line bg-white p-2.25 max-[680px]:p-1.5">
      <div className="aspect-[1.42] rounded-sm bg-photo" />

      <div className="flex flex-1 flex-col px-1 pt-2.5 pb-1.25">
        <div className="mb-1 h-3 w-2/5 rounded-sm bg-photo" />

        <div className="mb-2.5 flex min-h-9.5 flex-col gap-2">
          <div className="h-3 w-full rounded-sm bg-line" />
          <div className="h-3 w-3/4 rounded-sm bg-line" />
        </div>

        <div className="mt-auto">
          <div className="h-3.5 w-3/4 rounded-sm bg-photo" />
          <div className="mt-1.25 h-5 w-1/3 rounded-sm bg-line" />
        </div>
      </div>
    </div>
  );
}

function ProductCatalog({
  products,
  sort,
  onSortChange,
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
      <div className="mb-4.5 flex flex-wrap items-center justify-between gap-3">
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

        <div className="flex w-full max-w-125 flex-wrap items-center gap-2.5 max-[480px]:flex-col max-[480px]:items-stretch">
          <div className="flex h-11 min-w-40 flex-1 items-center gap-2.25 rounded-[5px] border border-line bg-white px-3.25 text-muted focus-within:outline-2 focus-within:outline-brand">
            <label htmlFor="product-search" className="sr-only">
              Search catalog
            </label>

            <img
              src="/images/icons/search.svg"
              alt=""
              className="size-4.5 shrink-0"
            />

            <input
              id="product-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search products"
              className="h-10.5 w-full min-w-0 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
            />
          </div>

          <div className="flex h-11 w-50 max-w-full shrink-0 items-center gap-2 rounded-[5px] border border-line bg-white px-3 text-muted focus-within:outline-2 focus-within:outline-brand max-[480px]:w-full">
            <label htmlFor="product-sort" className="sr-only">
              Sort products
            </label>

            <img
              src="/images/icons/sort.svg"
              alt=""
              className="size-4 shrink-0"
            />

            <select
              id="product-sort"
              value={sort}
              onChange={(event) => onSortChange(event.target.value)}
              className="h-full w-full min-w-0 cursor-pointer border-0 bg-transparent text-sm font-medium text-ink outline-none"
            >
              <option value="default">Sort by</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="name-asc">Name: A–Z</option>
              <option value="rating-desc">Rating: High to low</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div
          aria-hidden="true"
          className={`${catalogGridClass} motion-safe:animate-pulse`}
        >
          {Array.from({ length: productsPerPage }, (_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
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
        <div className="flex min-h-65 flex-col items-center justify-center gap-3 rounded-sm border border-line bg-white p-6 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-photo text-brand">
            <img
              src="/images/icons/search-empty.svg"
              alt=""
              className="size-7"
            />
          </div>

          <p className="text-lg font-bold">No products found</p>

          <p className="text-sm text-muted">
            {search.trim()
              ? "Try a different search keyword."
              : selectedCategory !== "All Products"
                ? "Try selecting another category."
                : "No products are currently available."}
          </p>

          {search.trim() !== "" && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="mt-2 min-h-11 cursor-pointer rounded bg-accent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover"
            >
              Clear search
            </button>
          )}
        </div>
      ) : (
        <>
          <div className={catalogGridClass}>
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
