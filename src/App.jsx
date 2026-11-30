import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import CatalogHero from "./components/CatalogHero.jsx";
import CategorySidebar from "./components/CategorySidebar.jsx";
import ProductCatalog from "./components/ProductCatalog.jsx";
import Footer from "./components/Footer.jsx";
import { getProducts } from "./services/api.js";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products on initial render
  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const data = await getProducts();

        // Map API data to the catalog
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

  return (
    <>
      <Header />

      <main className="mx-auto max-w-330 px-10 max-[1020px]:px-6 max-[680px]:px-4.5">
        <CatalogHero />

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
          <div className="grid grid-cols-[218px_minmax(0,1fr)] gap-9 pt-10 max-[1020px]:grid-cols-[180px_minmax(0,1fr)] max-[1020px]:gap-6 max-[680px]:grid-cols-1 max-[680px]:gap-6 max-[680px]:pt-6">
            <CategorySidebar products={products} />
            <ProductCatalog products={products} />
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
