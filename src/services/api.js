const BASE_URL = "https://fakestoreapi.com";

// Handle API requests and responses
async function request(path, { method = "GET", body, token, signal } = {}) {
  const headers = {
    Accept: "application/json",
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const timeout = AbortSignal.timeout(15000);
  const requestSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      signal: requestSignal,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (
      response.status === 404 &&
      method === "GET" &&
      /^\/products\/\d+$/.test(path)
    ) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Request failed (${response.status}). Please try again.`);
    }

    const text = await response.text();

    if (!text.trim()) {
      return null;
    }

    try {
      return JSON.parse(text);
    } catch {
      throw new Error("The API returned an invalid response.");
    }
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }

    if (timeout.aborted) {
      throw new Error("The request timed out. Please try again.");
    }

    if (error instanceof TypeError) {
      throw new Error(
        "Could not connect. Check your connection and try again.",
      );
    }

    throw error;
  }
}

function validateProduct(product) {
  if (
    !product ||
    !Number.isInteger(product.id) ||
    typeof product.title !== "string" ||
    typeof product.category !== "string" ||
    typeof product.image !== "string" ||
    !Number.isFinite(product.price)
  ) {
    throw new Error("Invalid product data.");
  }

  if (
    product.rating != null &&
    (!Number.isFinite(product.rating.rate) ||
      !Number.isFinite(product.rating.count))
  ) {
    throw new Error("Invalid product rating.");
  }

  return product;
}

function validateProductList(data) {
  if (!Array.isArray(data)) {
    throw new Error("Invalid product list.");
  }

  return data.map(validateProduct);
}

// Fetch all products
export async function getProducts(signal) {
  const data = await request("/products", { signal });

  return validateProductList(data);
}

// Fetch a single product
export async function getProductById(id, signal) {
  const data = await request(`/products/${encodeURIComponent(id)}`, { signal });

  if (data === null || data === "") {
    return null;
  }

  return validateProduct(data);
}

// Fetch product categories
export async function getCategories(signal) {
  const data = await request("/products/categories", {
    signal,
  });

  if (
    !Array.isArray(data) ||
    !data.every((category) => typeof category === "string")
  ) {
    throw new Error("Invalid category data.");
  }

  return data;
}

// Fetch products by category
export async function getProductsByCategory(category, signal) {
  const data = await request(
    `/products/category/${encodeURIComponent(category)}`,
    { signal },
  );

  return validateProductList(data);
}

// Create a product
export async function createProduct(product, token) {
  return request("/products", {
    method: "POST",
    body: product,
    token,
  });
}

// Update a product
export async function updateProduct(id, product, token) {
  return request(`/products/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: product,
    token,
  });
}

// Delete a product
export async function deleteProduct(id, token) {
  return request(`/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}
