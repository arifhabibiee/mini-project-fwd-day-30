import { useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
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

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [currentPage, setCurrentPage] = useState(1);

  const allRequest = useRequest(getProducts);
  const categoriesRequest = useRequest(getCategories);

  // Fetch products for the selected category
  const loadCategoryProducts = useCallback(
    async (signal) => {
      if (selectedCategory === "All Products") {
        return [];
      }

      return getProductsByCategory(selectedCategory, signal);
    },
    [selectedCategory],
  );

  const categoryRequest = useRequest(loadCategoryProducts);

  const activeRequest =
    selectedCategory === "All Products" ? allRequest : categoryRequest;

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

  // Handle page navigation
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, key]);

  function handleSearch(value) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleCategory(category) {
    setSelectedCategory(category);
    setCurrentPage(1);
  }

  // Filter products by search keyword
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <main className="mx-auto w-full max-w-330 px-10 max-[960px]:px-6 max-[680px]:px-4">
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
          search={search}
          onSearchChange={handleSearch}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          selectedCategory={selectedCategory}
          loading={activeRequest.loading}
          error={activeRequest.error}
          onRetry={activeRequest.retry}
        />
      </div>
    </main>
  );
}

export default Home;
