
import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../../api/products";

const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: 10 * 60 * 1000,
    retry: 1,
  });
};

export default useCategories;

