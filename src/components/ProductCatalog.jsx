import ProductCard from "./ProductCard.jsx";

function ProductCatalog({
  products,
  search,
  onSearchChange,
  currentPage,
  onPageChange,
}) {
  const productsPerPage = 6;

  // Pagination
  const totalPages = Math.ceil(products.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const visibleProducts = products.slice(startIndex, endIndex);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="min-w-0"
    >
      <div className="mb-5 flex items-end justify-between gap-3 max-[680px]:flex-col max-[680px]:items-start">
        <div className="min-w-0">
          <h2
            id="products-heading"
            className="text-[28px] font-bold tracking-[-0.035em] max-[680px]:text-[23px]"
          >
            Products
          </h2>

          <p className="mt-1.5 text-sm text-muted">
            {products.length} products
          </p>
        </div>

        <div className="w-full min-w-0 max-w-xs max-[680px]:max-w-none">
          <label
            htmlFor="product-search"
            className="mb-2 block text-sm font-bold"
          >
            Search catalog
          </label>

          <div className="flex min-h-11.5 items-center gap-2 rounded-[5px] border border-[#B7BDC6] bg-white px-3 py-2.5 text-muted focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand">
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
              className="w-full min-w-0 border-0 bg-transparent text-base text-ink outline-none placeholder:text-muted"
            />
          </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="rounded-xl border border-line py-16 text-center">
          <p className="font-semibold">No products found.</p>
          <p className="mt-2 text-sm text-muted">
            Try another search or category.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 min-[351px]:grid-cols-2 min-[1021px]:grid-cols-3 max-[680px]:gap-x-3 max-[680px]:gap-y-4.5">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted">
              Showing {startIndex + 1}–{Math.min(endIndex, products.length)} of{" "}
              {products.length} products
            </p>

            {totalPages > 1 && (
              <nav
                aria-label="Product pagination"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => onPageChange(currentPage - 1)}
                  className="cursor-pointer rounded-md border border-line px-3 py-2 text-sm hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, index) => {
                  const page = index + 1;

                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => onPageChange(page)}
                      aria-current={currentPage === page ? "page" : undefined}
                      className={`min-w-9 cursor-pointer rounded-md border border-line px-3 py-2 text-sm ${
                        currentPage === page
                          ? "bg-brand font-semibold text-white"
                          : "hover:bg-white"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => onPageChange(currentPage + 1)}
                  className="cursor-pointer rounded-md border border-line px-3 py-2 text-sm hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </>
      )}

      <p className="mt-5 text-xs leading-normal text-muted">
        Product data provided by Fake Store API.
      </p>
    </section>
  );
}

export default ProductCatalog;
