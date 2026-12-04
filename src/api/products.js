
import axios from "axios";

export const api = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// Fetch all products
export const fetchProducts = async () => {
  const response = await api.get("/products?limit=0");

  return response.data.products;
};

// Fetch all product categories
export const fetchCategories = async () => {
  const response = await api.get("/products/categories");

  return response.data;
};

// Fetch products belonging to one category
export const fetchProductsByCategory = async (category) => {
  const response = await api.get(
    `/products/category/${encodeURIComponent(category)}`
  );

  return response.data.products;
};

// Fetch a single product
export const fetchProductById = async (id) => {
  const response = await api.get(`/products/${id}`);

  return response.data;
};
