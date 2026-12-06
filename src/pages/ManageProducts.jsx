import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ProductImage from "../components/ProductImage.jsx";
import ProductListItem from "../components/ProductListItem.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useRequest } from "../hooks/useRequest.js";
import {
  getProducts,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/api.js";

const initialForm = {
  title: "",
  price: "",
  category: "",
  image: "",
  description: "",
};

const fieldClass =
  "mt-1.5 min-h-11 w-full rounded border border-line bg-white px-3 py-2.5 outline-none focus:border-brand focus:ring-1 focus:ring-brand";

const buttonClass =
  "min-h-10 cursor-pointer rounded border border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-brand disabled:cursor-not-allowed disabled:opacity-60";

function productKey(product) {
  return product.localKey !== undefined
    ? `local-${product.localKey}`
    : product.id;
}

function ManageProducts() {
  const { session } = useAuth();

  const productsRequest = useRequest(getProducts);
  const categoriesRequest = useRequest(getCategories);

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [changes, setChanges] = useState({});
  const [addedProducts, setAddedProducts] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const nextLocalId = useRef(1);
  const formRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const products = (productsRequest.data ?? [])
    .map((product) =>
      Object.hasOwn(changes, product.id) ? changes[product.id] : product,
    )
    .filter(Boolean);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm(initialForm);
    setEditingId(null);
  }

  function handleEdit(product) {
    setEditingId(productKey(product));

    setForm({
      title: product.title,
      price: String(product.price),
      category: product.category,
      image: product.image,
      description: product.description ?? "",
    });

    setError("");
    setNotice("");

    formRef.current?.scrollIntoView({
      block: "start",
    });
  }

  function validImageUrl(value) {
    try {
      const url = new URL(value.trim());

      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (busy) return;

    setError("");
    setNotice("");

    const price = Number(form.price);
    const priceInput = event.currentTarget.elements.namedItem("price");
    const categories = categoriesRequest.data ?? [];

    if (
      !form.title.trim() ||
      !form.price.trim() ||
      !Number.isFinite(price) ||
      !priceInput.validity.valid ||
      !categories.includes(form.category) ||
      !form.description.trim() ||
      (form.image.trim() !== "" && !validImageUrl(form.image))
    ) {
      setError(
        "Enter a title, a price of at least $0.01 with up to two decimal places, a valid category and description. If provided, the image URL must use HTTP(S).",
      );

      return;
    }

    const product = {
      title: form.title.trim(),
      price,
      category: form.category,
      image: form.image.trim(),
      description: form.description.trim(),
    };

    setBusy(true);

    try {
      if (editingId === null) {
        const response = await createProduct(product, session.token);

        if (!Number.isSafeInteger(response?.id) || response.id <= 0) {
          throw new Error("Product creation was not confirmed.");
        }

        const localKey = nextLocalId.current++;

        setAddedProducts((previous) => [
          {
            ...product,
            id: response.id,
            localKey,
          },
          ...previous,
        ]);

        setNotice("Product added.");
      } else if (typeof editingId === "string") {
        setAddedProducts((previous) =>
          previous.map((item) =>
            productKey(item) === editingId ? { ...item, ...product } : item,
          ),
        );

        setNotice("Product updated.");
      } else {
        const response = await updateProduct(editingId, product, session.token);

        if (response?.id !== editingId) {
          throw new Error("Product update was not confirmed.");
        }

        setChanges((previous) => ({
          ...previous,
          [editingId]: {
            ...product,
            id: editingId,
          },
        }));

        setNotice("Product updated.");
      }

      resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(product) {
    if (busy) return;

    const confirmed = window.confirm(`Delete ${product.title}?`);

    if (!confirmed) return;

    setBusy(true);
    setError("");
    setNotice("");

    try {
      if (product.localKey !== undefined) {
        setAddedProducts((previous) =>
          previous.filter((item) => item.localKey !== product.localKey),
        );
      } else {
        await deleteProduct(product.id, session.token);

        setChanges((previous) => ({
          ...previous,
          [product.id]: null,
        }));
      }

      if (editingId === productKey(product)) {
        resetForm();
      }

      setNotice("Product removed.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const imageUrl = form.image.trim();
  const previewImage = validImageUrl(imageUrl) ? imageUrl : "";

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-330 px-10 py-10 max-[960px]:px-6 max-[680px]:px-4"
    >
      <Link to="/" className="text-sm font-semibold text-brand hover:underline">
        &lsaquo; Back to catalog
      </Link>

      <h1 className="mt-4 text-3xl font-bold">Manage products</h1>

      <p className="mt-2 text-muted">Add, edit and remove products.</p>

      <section
        ref={formRef}
        className="mt-6 rounded border border-line bg-white p-6 max-[680px]:p-4"
      >
        <h2 className="mb-5 text-xl font-bold">
          {editingId === null ? "Add product" : "Edit product"}
        </h2>

        {categoriesRequest.loading && (
          <p role="status" className="mb-3 text-sm text-muted">
            Loading categories...
          </p>
        )}

        {categoriesRequest.error && (
          <div className="mb-4">
            <p role="alert" className="text-sm text-red-700">
              {categoriesRequest.error}
            </p>

            <button
              type="button"
              onClick={categoriesRequest.retry}
              className="mt-2 cursor-pointer text-sm font-bold text-brand hover:underline"
            >
              Try again
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <fieldset
            disabled={busy}
            className="grid grid-cols-2 gap-4 max-[680px]:grid-cols-1"
          >
            <label className="text-sm font-semibold">
              Title
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                className={fieldClass}
                required
              />
            </label>

            <label className="text-sm font-semibold">
              Price (USD)
              <input
                name="price"
                type="number"
                min="0.01"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                className={fieldClass}
                required
              />
            </label>

            <label className="text-sm font-semibold">
              Category
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={fieldClass}
                required
              >
                <option value="">Select category</option>

                {(categoriesRequest.data ?? []).map((category) => (
                  <option key={category} value={category}>
                    {category === "jewelery" ? "Jewelry" : category}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-semibold">
              Image URL
              <input
                name="image"
                type="url"
                value={form.image}
                onChange={handleChange}
                className={fieldClass}
                placeholder="https://example.com/product.jpg"
              />
              <span className="mt-1.5 block text-xs font-normal text-muted">
                Leave blank to use the default product image.
              </span>
            </label>

            <div className="col-span-full">
              <p className="mb-2 text-sm font-semibold">Image preview</p>

              <div className="h-32 w-32 overflow-hidden rounded border border-line bg-photo">
                <ProductImage
                  key={previewImage}
                  src={previewImage}
                  alt="Product image preview"
                  loading="eager"
                  className="h-full w-full object-contain p-3 mix-blend-multiply"
                />
              </div>
            </div>

            <label className="col-span-full text-sm font-semibold">
              Description
              <textarea
                name="description"
                rows={4}
                value={form.description}
                onChange={handleChange}
                className={fieldClass}
                required
              />
            </label>

            <div className="col-span-full flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={
                  busy ||
                  categoriesRequest.loading ||
                  Boolean(categoriesRequest.error)
                }
                className="min-h-11 cursor-pointer rounded bg-accent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy
                  ? "Working..."
                  : editingId === null
                    ? "Add product"
                    : "Save changes"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className={buttonClass}
                >
                  Cancel
                </button>
              )}
            </div>
          </fieldset>
        </form>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {notice && (
          <p
            role="status"
            className="mt-4 rounded border border-accent bg-accent/20 p-3 text-sm text-brand"
          >
            {notice}
          </p>
        )}
      </section>

      <section className="mt-6 rounded border border-line bg-white p-6 max-[680px]:p-4">
        <h2 className="mb-4 text-xl font-bold">Products</h2>

        {productsRequest.loading ? (
          <p role="status" className="py-6 text-muted">
            Loading products...
          </p>
        ) : productsRequest.error ? (
          <div className="py-6">
            <p role="alert" className="text-red-700">
              {productsRequest.error}
            </p>

            <button
              type="button"
              onClick={productsRequest.retry}
              className="mt-3 cursor-pointer font-semibold text-brand hover:underline"
            >
              Try again
            </button>
          </div>
        ) : products.length === 0 && addedProducts.length === 0 ? (
          <p className="py-6 text-muted">No products found.</p>
        ) : (
          <ul className="divide-y divide-line">
            {[...addedProducts, ...products].map((product) => (
              <ProductListItem
                key={productKey(product)}
                product={product}
                busy={busy}
                onEdit={handleEdit}
                onDelete={handleDelete}
                buttonClass={buttonClass}
              />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default ManageProducts;
