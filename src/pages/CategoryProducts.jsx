
import { useQuery } from "@tanstack/react-query";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faRotateRight,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

import { fetchProductsByCategory } from "../api/products";
import ProductCard from "../features/products/ProductCard";

function CategoryProducts({ category, onBack }) {
  const {
    data: products,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["products", "category", category],
    queryFn: () => fetchProductsByCategory(category),
    enabled: Boolean(category),
    staleTime: 5 * 60 * 1000,
  });

  return (
    <section>
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 font-semibold text-[#064E3B] hover:text-[#B58A45]"
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        Back to Categories
      </button>

      <div className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#B58A45]">
          Explore Isoko
        </p>

        <h1 className="mt-2 text-3xl font-extrabold capitalize text-[#064E3B]">
          {category?.replaceAll("-", " ")}
        </h1>

        <p className="mt-2 text-[#806F59]">
          Explore products in this category.
        </p>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-2xl bg-[#D6B98C]/50"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-2xl bg-[#F2EBDD] p-8 text-center">
          <FontAwesomeIcon
            icon={faTriangleExclamation}
            className="mb-4 text-4xl text-red-600"
          />

          <h2 className="text-xl font-bold text-[#064E3B]">
            Unable to load products
          </h2>

          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="mt-5 rounded-xl bg-[#064E3B] px-5 py-3 font-semibold text-[#E9DFCE] hover:bg-[#176B45]"
          >
            <FontAwesomeIcon icon={faRotateRight} className="mr-2" />
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        </div>
      )}

      {!isLoading && !isError && products?.length === 0 && (
        <div className="rounded-2xl bg-[#F2EBDD] p-8 text-center">
          <h2 className="text-xl font-bold text-[#064E3B]">
            No products in this category
          </h2>
        </div>
      )}

      {!isLoading && !isError && products?.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CategoryProducts;
