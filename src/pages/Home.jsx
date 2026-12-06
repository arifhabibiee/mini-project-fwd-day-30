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

function Home() {
  const { hash, key } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("q") ?? "";
  const categoryParam = searchParams.get("category") ?? "";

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
  const isSearching = search.trim() !== "";

  const categoryTotal = (allRequest.data ?? []).filter(
    (product) =>
      selectedCategory === "All Products" ||
      product.category === selectedCategory,
  ).length;

  const totalPages = Math.ceil(categoryTotal / productsPerPage);

  const requestedPage = Math.max(1, Math.min(currentPage, totalPages || 1));

  const limit = isSearching ? undefined : requestedPage * productsPerPage;

  const catalogReady =
    Array.isArray(allRequest.data) && !categoryPending && !categoryError;

  // Fetch products for the current page or search
  const loadCatalog = useCallback(
    async (signal) => {
      if (!catalogReady) {
        return [];
      }

      if (selectedCategory === "All Products") {
        return isSearching ? [] : getProducts(signal, limit);
      }

      return getProductsByCategory(selectedCategory, signal, limit);
    },
    [catalogReady, selectedCategory, isSearching, limit],
  );

  const catalogRequest = useRequest(loadCatalog);

  const activeRequest =
    isSearching && selectedCategory === "All Products"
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

  // Filter products by search keyword
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const totalProducts = isSearching ? filteredProducts.length : categoryTotal;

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
          products={filteredProducts}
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
