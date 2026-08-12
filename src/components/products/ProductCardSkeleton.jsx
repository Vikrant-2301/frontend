const ProductCardSkeleton = () => (
  <div className="flex flex-col h-full bg-white border border-slate-200 rounded-2xl overflow-hidden animate-pulse">
    {/* Image */}
    <div className="aspect-[4/3] bg-slate-100" />
    {/* Content */}
    <div className="p-5 space-y-3 flex-1">
      <div className="h-4 bg-slate-100 rounded-md w-3/4" />
      <div className="h-3 bg-slate-100 rounded-md w-full" />
      <div className="h-3 bg-slate-100 rounded-md w-2/3" />
      <div className="h-3 bg-slate-100 rounded-md w-1/3 mt-2" />
      <div className="pt-3 border-t border-slate-100 flex justify-between">
        <div className="h-5 bg-slate-100 rounded-md w-1/4" />
        <div className="h-4 bg-slate-100 rounded-md w-1/4" />
      </div>
    </div>
  </div>
);

export default ProductCardSkeleton;
