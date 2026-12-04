function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null;
  }

  const buttonClass =
    "flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm border border-line bg-white px-3 text-sm font-semibold transition-colors hover:border-brand disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <nav
      aria-label="Product pagination"
      className="ml-auto flex flex-wrap items-center justify-end gap-2 max-[680px]:gap-1.25"
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={buttonClass}
      >
        ‹
      </button>

      {Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;
        const isActive = currentPage === page;

        return (
          <button
            key={page}
            type="button"
            aria-label={`Page ${page}`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onPageChange(page)}
            className={`flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm border px-3 text-sm font-semibold transition-colors ${
              isActive
                ? "border-accent bg-accent text-ink"
                : "border-line bg-white hover:border-brand"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={buttonClass}
      >
        ›
      </button>
    </nav>
  );
}

export default Pagination;
