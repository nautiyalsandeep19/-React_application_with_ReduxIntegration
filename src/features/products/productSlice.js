import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import productService from "./productService";

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async (params) => {
    return await productService.getProducts(params);
  },
);

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async () => {
    return await productService.getCategories();
  },
);

export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id) => {
    return await productService.getProductById(id);
  },
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    product: null,
    total: 0,
    categories: [],
    isLoading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.products;
        state.total = action.payload.total;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })

      .addCase(fetchProductById.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.product = action.payload;
      });
  },
});

export default productSlice.reducer;
