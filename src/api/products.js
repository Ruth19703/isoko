
import axios from "axios";

export const api = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// Fetch grocery products
export const fetchProducts = async () => {
  const response = await api.get("/products/category/groceries");

  return response.data.products;
};

// Fetch a single product
export const fetchProductById = async (id) => {
  const response = await api.get(`/products/${id}`);

  return response.data;
};
