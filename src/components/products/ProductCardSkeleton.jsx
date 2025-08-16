const ProductCardSkeleton = () => (
  <div className="flex h-full w-full max-w-sm flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
    {/* Animated Pulse Container */}
    <div className="animate-pulse">
      {/* Image Placeholder */}
      <div className="mb-5 h-60 w-full rounded-md bg-gray-200"></div>

      {/* Content Placeholder */}
      <div className="space-y-3">
        {/* Category Placeholder */}
        <div className="h-3 w-1/3 rounded-md bg-gray-200"></div>
        {/* Title Placeholder */}
        <div className="h-5 w-3/4 rounded-md bg-gray-200"></div>
        {/* Rating Placeholder */}
        <div className="h-4 w-1/2 rounded-md bg-gray-200"></div>
        {/* Description Placeholder */}
        <div className="space-y-2 pt-2">
          <div className="h-3 w-full rounded-md bg-gray-200"></div>
          <div className="h-3 w-5/6 rounded-md bg-gray-200"></div>
        </div>
      </div>

      {/* Footer Placeholder */}
      <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-5">
        <div className="h-7 w-1/4 rounded-md bg-gray-200"></div>
        <div className="h-5 w-1/3 rounded-md bg-gray-200"></div>
      </div>
    </div>
  </div>
);

export default ProductCardSkeleton;
