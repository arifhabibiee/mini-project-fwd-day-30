const BASE_URL = "https://fakestoreapi.com";

// Fetch products from the API
export async function getProducts() {
  const response = await fetch(`${BASE_URL}/products`);

  if (!response.ok) {
    throw new Error("Failed to load products");
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid product data");
  }

  return data;
}

// Fetch a single product
export async function getProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to load product");
  }

  const data = await response.json();

  if (data === null || data === "") {
    return null;
  }

  if (!data || typeof data.id !== "number" || !data.rating) {
    throw new Error("Invalid product data");
  }

  return data;
}
