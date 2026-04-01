import ProductSkeleton from "./ProductSkeleton";

const ProductDetailsSkeleton = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="w-full h-96 bg-gray-200 rounded-lg" />

        <div className="space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
          <div className="h-6 bg-gray-200 rounded w-1/3 mt-6" />
          <div className="h-12 bg-gray-200 rounded w-40 mt-6" />
        </div>
      </div>

      <div className="mt-14">
        <div className="h-6 bg-gray-200 rounded w-48 mb-6" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeleton;
