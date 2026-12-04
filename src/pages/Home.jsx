import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import CatalogHero from "../components/CatalogHero.jsx";
import CategorySidebar from "../components/CategorySidebar.jsx";
import ProductCatalog from "../components/ProductCatalog.jsx";
import { getProducts } from "../services/api.js";

function Home() {
  const { hash, key } = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch products from the API
  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const data = await getProducts();

        const formattedProducts = data.map((product) => ({
          id: product.id,
          name: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          description: product.description,
          rating: product.rating.rate,
          reviews: product.rating.count,
          alt: product.title,
        }));

        if (active) {
          setProducts(formattedProducts);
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

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [hash, key]);

  useEffect(() => {
    if (hash && !loading) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, key, loading]);

  // Handle search and category changes
  function handleSearch(value) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleCategory(category) {
    setSelectedCategory(category);
    setCurrentPage(1);
  }

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      selectedCategory === "All Products" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <main className="mx-auto w-full max-w-330 px-10 max-[960px]:px-6 max-[680px]:px-4">
        <CatalogHero products={products} />

        {loading ? (
          <p role="status" className="py-16 text-center text-muted">
            Loading products...
          </p>
        ) : error ? (
          <p role="alert" className="py-16 text-center text-red-600">
            {error}
          </p>
        ) : products.length === 0 ? (
          <p className="py-16 text-center text-muted">No products found.</p>
        ) : (
          <div className="grid grid-cols-[212px_minmax(0,1fr)] gap-8.5 pt-7.5 pb-12 max-[960px]:grid-cols-[165px_minmax(0,1fr)] max-[960px]:gap-5.5 max-[680px]:grid-cols-1 max-[680px]:gap-4.5 max-[680px]:pt-5.5 max-[680px]:pb-9">
            <CategorySidebar
              products={products}
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategory}
            />

            <ProductCatalog
              products={filteredProducts}
              search={search}
              onSearchChange={handleSearch}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              selectedCategory={selectedCategory}
            />
          </div>
        )}
      </main>
    </>
  );
}

export default Home;
