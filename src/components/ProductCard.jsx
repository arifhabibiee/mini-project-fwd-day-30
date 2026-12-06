import { Link, useLocation } from "react-router-dom";
import ProductRating from "./ProductRating.jsx";
import ProductImage from "./ProductImage.jsx";

function ProductCard({ product }) {
  const { search: catalogSearch } = useLocation();
  const priceText = `$${product.price.toFixed(2)}`;
  const category =
    product.category === "jewelery" ? "Jewelry" : product.category;

  return (
    <article className="product-card relative flex min-w-0 flex-col rounded-sm border border-line bg-white p-2.25 max-[680px]:p-1.5">
      <div className="flex aspect-[1.42] items-center justify-center overflow-hidden rounded-sm bg-photo p-3 max-[680px]:p-1.75">
        <ProductImage
          src={product.image}
          alt={product.alt || product.name}
          loading="lazy"
          className="h-full w-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="flex flex-1 flex-col px-1 pt-2.5 pb-1.25">
        <p className="mb-1 text-xs capitalize text-muted max-[680px]:text-[11px]">
          {category}
        </p>

        <h3 className="mb-2.5 min-h-9.5 text-[15px] leading-[1.35] font-semibold wrap-break-word max-[680px]:min-h-9 max-[680px]:text-[13px]">
          <Link
            to={`/products/${product.id}`}
            state={{ catalogSearch }}
            className="product-trigger hover:text-brand"
            aria-label={`View details: ${product.name}`}
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto">
          <ProductRating rating={product.rating} reviews={product.reviews} />

          <p className="mt-1.25 text-[17px] font-bold tracking-tight text-ink max-[680px]:text-[15px]">
            {priceText}
          </p>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
