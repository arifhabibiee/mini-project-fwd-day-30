import { useState } from "react";

function ProductImage({ src, alt, className, loading = "lazy" }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={`${alt}: image unavailable`}
        className="flex h-full w-full items-center justify-center p-2 text-center text-sm font-medium text-muted"
      >
        Image unavailable
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}

export default ProductImage;
