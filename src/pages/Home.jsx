import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductSkeleton from "../components/ProductSkeleton";

import {
  fetchProducts,
  fetchCategories,
} from "../features/products/productSlice";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const limit = 8;
  const skip = (page - 1) * limit;

  const { products, total, categories, isLoading } = useSelector(
    (state) => state.products,
  );

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    let query = `?limit=${limit}&skip=${skip}`;

    if (selectedCategory !== "all") {
      query = `/category/${selectedCategory}?limit=${limit}&skip=${skip}`;
    }

    dispatch(fetchProducts(query));
  }, [dispatch, page, selectedCategory]);

  const totalPages = Math.ceil(total / limit);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Products</h2>
        <button
          className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="mb-8 flex items-center gap-4">
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setPage(1);
          }}
          className="border rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-gray-600"
        >
          <option value="all">All Categories</option>

          {categories?.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {isLoading
          ? Array.from({ length: limit }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))
          : products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col bg-white border rounded-xl shadow-sm hover:shadow-xl transition transform hover:-translate-y-1"
              >
                <div className="h-48 w-full overflow-hidden rounded-t-xl bg-gray-100">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-col flex-grow p-4">
                  <h4 className="text-lg font-semibold line-clamp-2">
                    {product.title}
                  </h4>

                  <p className="text-gray-600 mt-2 font-medium">
                    ₹ {product.price}
                  </p>

                  <div className="flex-grow" />

                  <Link
                    to={`/product/${product.id}`}
                    className="mt-4 w-full text-center bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-900 transition font-medium"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            ))}
      </div>

      <div className="mt-12 flex justify-center items-center gap-6">
        <button
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
          className="px-4 py-2 border rounded-lg disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-gray-700 font-medium">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((prev) => prev + 1)}
          className="px-4 py-2 border rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Home;
