import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import ProductDetailsSkeleton from "../components/ProductDetailsSkeleton";
import {
  fetchProductById,
  fetchProducts,
} from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    product,
    products: relatedProducts,
    isLoading,
  } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (product?.category) {
      dispatch(fetchProducts(`/category/${product.category}?limit=5`));
    }
  }, [dispatch, product]);

  if (isLoading || !product) {
    return <ProductDetailsSkeleton />;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-96 object-cover rounded-lg"
        />

        <div>
          <h2 className="text-3xl font-bold">{product.title}</h2>
          <p className="text-gray-600 mt-4">{product.description}</p>

          <p className="text-2xl font-semibold mt-6">₹ {product.price}</p>

          <button
            onClick={() => dispatch(addToCart(product))}
            className="mt-6 bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="mt-14">
        <h3 className="text-2xl font-bold mb-6">Related Products</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts
            .filter((item) => item.id !== product.id)
            .map((item) => (
              <Link
                to={`/product/${item.id}`}
                key={item.id}
                className="border rounded-lg p-4 hover:shadow-lg transition"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-40 w-full object-cover rounded"
                />

                <h4 className="mt-3 font-semibold line-clamp-2">
                  {item.title}
                </h4>

                <p className="mt-1 font-medium text-gray-700">₹ {item.price}</p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
