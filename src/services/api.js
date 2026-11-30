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
