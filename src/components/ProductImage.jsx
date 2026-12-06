import { useState } from "react";

const fallbackImage = `${import.meta.env.BASE_URL}images/product-placeholder.svg`;

function ProductImage({ src, alt, className, loading = "lazy" }) {
  const [failedSrc, setFailedSrc] = useState(null);

  const imageSrc = typeof src === "string" ? src.trim() : "";

  const useFallback = !imageSrc || failedSrc === imageSrc;

  return (
    <img
      src={useFallback ? fallbackImage : imageSrc}
      alt={useFallback ? `${alt}: image unavailable` : alt}
      loading={loading}
      className={className}
      onError={useFallback ? undefined : () => setFailedSrc(imageSrc)}
    />
  );
}

export default ProductImage;
