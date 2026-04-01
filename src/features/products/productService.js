import axios from "axios";

const API_URL = "https://dummyjson.com/products";

const getProducts = async (params = "") => {
  const response = await axios.get(`${API_URL}${params}`);
  return response.data;
};

const getCategories = async () => {
  const response = await axios.get(`${API_URL}/categories`);
  return response.data;
};

const getProductById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

const productService = {
  getProducts,
  getCategories,
  getProductById,
};

export default productService;
