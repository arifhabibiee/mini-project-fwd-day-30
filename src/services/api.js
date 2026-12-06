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
      /^\/(products|users)\/\d+$/.test(path)
    ) {
      return null;
    }

    if (!response.ok) {
      if (
        path === "/auth/login" &&
        (response.status === 401 || response.status === 403)
      ) {
        throw new Error("Incorrect username or password.");
      }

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
    !Number.isSafeInteger(product.id) ||
    product.id <= 0 ||
    typeof product.title !== "string" ||
    !product.title.trim() ||
    typeof product.category !== "string" ||
    !product.category.trim() ||
    !Number.isFinite(product.price) ||
    product.price < 0
  ) {
    throw new Error("Invalid product data.");
  }

  const rate = product.rating?.rate;
  const count = product.rating?.count;

  const validRate = Number.isFinite(rate) && rate >= 0 && rate <= 5;

  const validCount = Number.isSafeInteger(count) && count >= 0;

  return {
    ...product,
    image: typeof product.image === "string" ? product.image.trim() : "",
    description:
      typeof product.description === "string" ? product.description.trim() : "",
    rating: validRate ? { rate, count: validCount ? count : null } : null,
  };
}

function validateProductList(data) {
  if (!Array.isArray(data)) {
    throw new Error("Invalid product list.");
  }

  return data.map(validateProduct);
}

function limitQuery(limit) {
  if (limit === undefined) {
    return "";
  }

  if (!Number.isInteger(limit) || limit <= 0) {
    throw new Error("Invalid product limit.");
  }

  return `?limit=${limit}`;
}

// Fetch products with an optional limit
export async function getProducts(signal, limit) {
  const data = await request(`/products${limitQuery(limit)}`, { signal });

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

// Fetch products by category with an optional limit
export async function getProductsByCategory(category, signal, limit) {
  const data = await request(
    `/products/category/${encodeURIComponent(category)}${limitQuery(limit)}`,
    { signal },
  );

  return validateProductList(data);
}

function requireToken(token) {
  if (typeof token !== "string" || !token.trim()) {
    throw new Error("Please log in first.");
  }
}

// Create a product
export async function createProduct(product, token) {
  requireToken(token);

  return request("/products", {
    method: "POST",
    body: product,
    token,
  });
}

// Update a product
export async function updateProduct(id, product, token) {
  requireToken(token);

  return request(`/products/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: product,
    token,
  });
}

// Delete a product
export async function deleteProduct(id, token) {
  requireToken(token);

  return request(`/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}

// Authenticate a user
export async function loginUser(credentials) {
  const data = await request("/auth/login", {
    method: "POST",
    body: credentials,
  });

  if (typeof data?.token !== "string" || !data.token.trim()) {
    throw new Error("Login failed. No token was returned.");
  }

  return data.token;
}

// Register a new user
export async function registerUser(user) {
  const data = await request("/users", {
    method: "POST",
    body: user,
  });

  if (!Number.isInteger(data?.id) || data.id <= 0) {
    throw new Error("Registration could not be confirmed.");
  }

  return data.id;
}

// Select user information for the directory
function publicUser(user) {
  if (!user || !Number.isInteger(user.id) || user.id <= 0) {
    throw new Error("Invalid user data.");
  }

  const text = (value) => (typeof value === "string" ? value : "");
  const addressNumber = user.address?.number;

  return {
    id: user.id,
    username: text(user.username),
    email: text(user.email),
    name: {
      firstname: text(user.name?.firstname),
      lastname: text(user.name?.lastname),
    },
    phone: text(user.phone),
    address: {
      street: text(user.address?.street),
      number:
        Number.isFinite(addressNumber) || typeof addressNumber === "string"
          ? addressNumber
          : "",
      city: text(user.address?.city),
      zipcode: text(user.address?.zipcode),
    },
  };
}

// Fetch all users
export async function getUsers(token, signal) {
  requireToken(token);

  const data = await request("/users", {
    token,
    signal,
  });

  if (!Array.isArray(data)) {
    throw new Error("Invalid user list.");
  }

  return data.map(publicUser);
}

// Fetch a single user
export async function getUserById(id, token, signal) {
  requireToken(token);

  const data = await request(`/users/${encodeURIComponent(id)}`, {
    token,
    signal,
  });

  if (data === null || data === "") {
    return null;
  }

  return publicUser(data);
}
