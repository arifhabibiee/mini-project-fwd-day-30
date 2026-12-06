import ProductImage from "./ProductImage.jsx";

function ProductListItem({ product, busy, onEdit, onDelete, buttonClass }) {
  return (
    <li className="flex items-center justify-between gap-4 py-4 max-[680px]:flex-wrap">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded border border-line bg-photo">
          <ProductImage
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain p-1.5 mix-blend-multiply"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-semibold wrap-break-word">{product.title}</p>

          <p className="mt-1 text-sm text-muted">${product.price.toFixed(2)}</p>
        </div>
      </div>

      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => onEdit(product)}
          className={`${buttonClass} text-brand`}
        >
          Edit
        </button>

        <button
          type="button"
          disabled={busy}
          onClick={() => onDelete(product)}
          className={`${buttonClass} text-red-700`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ProductListItem;
