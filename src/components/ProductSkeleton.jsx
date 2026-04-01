const ProductSkeleton = () => {
  return (
    <div className="animate-pulse flex flex-col bg-white border rounded-xl shadow-sm">
      <div className="h-48 w-full bg-gray-200 rounded-t-xl" />

      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="h-10 bg-gray-200 rounded mt-4" />
      </div>
    </div>
  );
};

export default ProductSkeleton;
