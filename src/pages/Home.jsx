import { useEffect, useCallback } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import CatalogHero from "../components/CatalogHero.jsx";
import CategorySidebar from "../components/CategorySidebar.jsx";
import ProductCatalog from "../components/ProductCatalog.jsx";
import {
  getProducts,
  getCategories,
  getProductsByCategory,
} from "../services/api.js";
import { useRequest } from "../hooks/useRequest.js";

const sortModes = [
  "default",
  "price-asc",
  "price-desc",
  "name-asc",
  "rating-desc",
];

function sortableRating(rating) {
  return Number.isFinite(rating) && rating >= 0 && rating <= 5 ? rating : -1;
}

function sortProducts(products, sort) {
  const sorted = [...products];

  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);

    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);

    case "name-asc":
      return sorted.sort((a, b) =>
        a.name.localeCompare(b.name, "en", {
          sensitivity: "base",
        }),
      );

    case "rating-desc":
      return sorted.sort(
        (a, b) => sortableRating(b.rating) - sortableRating(a.rating),
      );

    default:
      return products;
  }
}

function Home() {
  const { hash, key } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("q") ?? "";
  const categoryParam = searchParams.get("category") ?? "";

  const sortParam = searchParams.get("sort");
  const sort = sortModes.includes(sortParam) ? sortParam : "default";

  const pageParam = searchParams.get("page") ?? "1";
  const parsedPage = Number(pageParam);

  const currentPage =
    /^[1-9]\d*$/.test(pageParam) && Number.isSafeInteger(parsedPage)
      ? parsedPage
      : 1;

  const allRequest = useRequest(getProducts);
  const categoriesRequest = useRequest(getCategories);

  const selectedCategory = categoriesRequest.data?.includes(categoryParam)
    ? categoryParam
    : "All Products";

  const categoryPending = Boolean(categoryParam) && categoriesRequest.loading;
  const categoryError = categoryParam ? categoriesRequest.error : "";

  const productsPerPage = 6;
  const needsFullCatalog = search.trim() !== "" || sort !== "default";

  const categoryTotal = (allRequest.data ?? []).filter(
    (product) =>
      selectedCategory === "All Products" ||
      product.category === selectedCategory,
  ).length;

  const totalPages = Math.ceil(categoryTotal / productsPerPage);

  const requestedPage = Math.max(1, Math.min(currentPage, totalPages || 1));

  const limit = needsFullCatalog ? undefined : requestedPage * productsPerPage;

  const catalogReady =
    Array.isArray(allRequest.data) && !categoryPending && !categoryError;

  // Fetch products for pagination, search or sorting
  const loadCatalog = useCallback(
    async (signal) => {
      if (!catalogReady) {
        return [];
      }

      if (selectedCategory === "All Products") {
        return needsFullCatalog ? [] : getProducts(signal, limit);
      }

      return getProductsByCategory(selectedCategory, signal, limit);
    },
    [catalogReady, selectedCategory, needsFullCatalog, limit],
  );

  const catalogRequest = useRequest(loadCatalog);

  const activeRequest =
    needsFullCatalog && selectedCategory === "All Products"
      ? allRequest
      : catalogRequest;

  const products = (activeRequest.data ?? []).map((product) => ({
    id: product.id,
    name: product.title,
    price: product.price,
    image: product.image,
    category: product.category,
    description: product.description,
    rating: product.rating?.rate,
    reviews: product.rating?.count,
    alt: product.title,
  }));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Scroll to the requested section
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, key]);

  function updateCatalogParams(changes, replace = false) {
    const next = new URLSearchParams(searchParams);

    for (const [name, value] of Object.entries(changes)) {
      if (value === null || value === "") {
        next.delete(name);
      } else {
        next.set(name, value);
      }
    }

    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace });
    }
  }

  function handleSearch(value) {
    updateCatalogParams(
      {
        q: value,
        page: null,
      },
      true,
    );
  }

  function handleCategory(category) {
    updateCatalogParams({
      category: category === "All Products" ? null : category,
      page: null,
    });
  }

  function handlePage(page) {
    updateCatalogParams({
      page: page === 1 ? null : String(page),
    });
  }

  function handleSort(value) {
    updateCatalogParams({
      sort: value === "default" ? null : value,
      page: null,
    });
  }

  // Filter and sort products before pagination
  const keyword = search.trim().toLowerCase();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(keyword),
  );

  const sortedProducts = sortProducts(filteredProducts, sort);

  const totalProducts = needsFullCatalog
    ? sortedProducts.length
    : categoryTotal;

  function handleRetry() {
    if (categoryError) {
      categoriesRequest.retry();
    }

    if (allRequest.error) {
      allRequest.retry();
    }

    if (activeRequest !== allRequest && activeRequest.error) {
      activeRequest.retry();
    }
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-330 px-10 max-[960px]:px-6 max-[680px]:px-4"
    >
      <CatalogHero products={allRequest.data ?? []} />

      <div className="grid grid-cols-[212px_minmax(0,1fr)] gap-8.5 pt-7.5 pb-12 max-[960px]:grid-cols-[165px_minmax(0,1fr)] max-[960px]:gap-5.5 max-[680px]:grid-cols-1 max-[680px]:gap-4.5 max-[680px]:pt-5.5 max-[680px]:pb-9">
        <CategorySidebar
          products={allRequest.data}
          categories={categoriesRequest.data ?? []}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategory}
          loading={categoriesRequest.loading}
          error={categoriesRequest.error}
          onRetry={categoriesRequest.retry}
        />

        <ProductCatalog
          products={sortedProducts}
          sort={sort}
          onSortChange={handleSort}
          totalProducts={totalProducts}
          productsPerPage={productsPerPage}
          search={search}
          onSearchChange={handleSearch}
          currentPage={currentPage}
          onPageChange={handlePage}
          selectedCategory={selectedCategory}
          loading={
            allRequest.loading || categoryPending || activeRequest.loading
          }
          error={allRequest.error || categoryError || activeRequest.error}
          onRetry={handleRetry}
        />
      </div>
    </main>
  );
}

export default Home;
