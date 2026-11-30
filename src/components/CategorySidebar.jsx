function CategorySidebar({ products, selectedCategory, onSelectCategory }) {
  const categories = [
    "All Products",
    ...new Set(products.map((product) => product.category)),
  ];

  return (
    <aside id="categories" aria-label="Product categories" className="min-w-0">
      <section aria-labelledby="category-heading">
        <h2 id="category-heading" className="mb-3.5 text-lg font-bold">
          Browse by category
        </h2>

        <ul className="grid gap-1 max-[680px]:flex max-[680px]:flex-wrap max-[680px]:gap-1.5">
          {categories.map((category) => {
            const count =
              category === "All Products"
                ? products.length
                : products.filter((product) => product.category === category)
                    .length;

            const isActive = selectedCategory === category;

            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  aria-pressed={isActive}
                  className={`flex w-full cursor-pointer items-center justify-between rounded px-2.5 py-2.75 text-left text-sm capitalize transition-colors max-[680px]:gap-2 max-[680px]:border max-[680px]:border-line max-[680px]:px-2.25 max-[680px]:py-1.75 ${
                    isActive
                      ? "bg-brand font-bold text-white"
                      : "border-b border-line text-muted hover:bg-white"
                  }`}
                >
                  <span>{category}</span>
                  <span className="tabular-nums">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );
}

export default CategorySidebar;
