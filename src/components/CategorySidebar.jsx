function CategorySidebar({
  products,
  categories,
  selectedCategory,
  onSelectCategory,
  loading,
  error,
  onRetry,
}) {
  const options = ["All Products", ...new Set(categories)];

  return (
    <aside
      id="categories"
      aria-labelledby="category-heading"
      className="min-w-0"
    >
      <h2 id="category-heading" className="mb-3.5 text-[17px] font-bold">
        Categories
      </h2>

      <ul className="grid gap-1 max-[680px]:flex max-[680px]:flex-wrap max-[680px]:gap-1.5">
        {options.map((category) => {
          const count =
            products === null
              ? null
              : category === "All Products"
                ? products.length
                : products.filter((product) => product.category === category)
                    .length;

          const isActive = selectedCategory === category;
          const label = category === "jewelery" ? "Jewelry" : category;

          return (
            <li key={category}>
              <button
                type="button"
                onClick={() => onSelectCategory(category)}
                aria-pressed={isActive}
                className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-sm border-b border-line px-3 py-2.5 text-left text-sm capitalize transition-colors max-[680px]:border max-[680px]:px-2.5 max-[680px]:text-xs ${
                  isActive
                    ? "border-accent bg-accent font-bold text-ink"
                    : "text-ink hover:bg-[#E8EAE3]"
                }`}
              >
                <span>{label}</span>
                <span className="tabular-nums">{count ?? "—"}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {loading && (
        <p role="status" className="mt-3 text-xs text-muted">
          Loading categories...
        </p>
      )}

      {error && (
        <div className="mt-3">
          <p role="alert" className="text-xs text-red-700">
            Could not load categories.
          </p>

          <button
            type="button"
            onClick={onRetry}
            className="mt-2 cursor-pointer text-sm font-semibold text-brand hover:underline"
          >
            Try again
          </button>
        </div>
      )}
    </aside>
  );
}

export default CategorySidebar;
