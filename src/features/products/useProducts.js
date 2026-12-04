
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../../api/products";

const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};

export default useProducts;
