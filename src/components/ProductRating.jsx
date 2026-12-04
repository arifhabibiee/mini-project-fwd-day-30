function ProductRating({ rating, reviews }) {
  if (rating == null) {
    return <p className="text-xs text-muted">No rating available</p>;
  }

  return (
    <p className="flex flex-wrap items-center gap-1.25 text-xs leading-snug text-muted max-[680px]:text-[11px]">
      <span aria-hidden="true" className="text-[13px] text-[#9B6200]">
        ★
      </span>

      <span>
        {rating.toFixed(1)}/5 ({reviews} reviews)
      </span>
    </p>
  );
}

export default ProductRating;
