function ProductRating({ rating, reviews }) {
  if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
    return <p className="text-xs text-muted">No rating available</p>;
  }

  const hasReviews = Number.isInteger(reviews) && reviews >= 0;

  return (
    <p className="flex flex-wrap items-center gap-1.25 text-xs leading-snug text-muted max-[680px]:text-[11px]">
      <span
        aria-hidden="true"
        className="inline-flex shrink-0 items-center gap-1"
      >
        {Array.from({ length: 5 }, (_, index) => {
          const fill = Math.min(1, Math.max(0, rating - index)) * 100;

          return (
            <span key={index} className="relative block size-3 shrink-0">
              <img
                src="/images/icons/star-empty.svg"
                alt=""
                className="size-full"
              />

              <img
                src="/images/icons/star-filled.svg"
                alt=""
                className="absolute inset-0 size-full"
                style={{
                  clipPath: `inset(0 ${100 - fill}% 0 0)`,
                }}
              />
            </span>
          );
        })}
      </span>

      <span>
        {rating.toFixed(1)}/5
        {hasReviews && ` (${reviews} ${reviews === 1 ? "review" : "reviews"})`}
      </span>
    </p>
  );
}

export default ProductRating;
