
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
    retry: 1,
  });

  const categoryTitle = category?.replaceAll("-", " ");

  return (
    <section className="w-full min-w-0">
      <button
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-bold text-[#064E3B] transition hover:bg-[#E9DFCE] hover:text-[#B58A45] focus:outline-none focus:ring-2 focus:ring-[#B58A45] sm:mb-7"
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        Back to Categories
      </button>

      <div className="mb-6 sm:mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A45] sm:text-sm">
          Explore Isoko
        </p>

        <h1 className="mt-2 break-words text-2xl font-extrabold capitalize text-[#064E3B] sm:text-3xl">
          {categoryTitle}
        </h1>

        <p className="mt-2 text-sm leading-6 text-[#806F59] sm:text-base">
          Discover products available in this category.
        </p>

        <div className="mt-4 h-1 w-16 rounded-full bg-[#B58A45]" />
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse overflow-hidden rounded-2xl border border-[#E9DFCE] bg-[#FFFCF8]"
            >
              <div className="h-44 bg-[#D6B98C]/40 sm:h-48 lg:h-52" />

              <div className="space-y-3 p-4">
                <div className="h-3 w-1/3 rounded bg-[#D6B98C]/50" />
                <div className="h-5 w-3/4 rounded bg-[#D6B98C]/50" />
                <div className="h-4 w-full rounded bg-[#D6B98C]/50" />
                <div className="h-10 w-full rounded-xl bg-[#D6B98C]/50" />
              </div>
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-2xl border border-[#E9DFCE] bg-[#FFFCF8] p-6 text-center shadow-sm sm:p-10">
          <FontAwesomeIcon
            icon={faTriangleExclamation}
            className="mb-4 text-3xl text-[#B58A45]"
          />

          <h2 className="text-lg font-bold text-[#064E3B] sm:text-xl">
            Unable to load products
          </h2>

          <p className="mt-2 text-sm text-[#806F59]">
            Please check your connection and try again.
          </p>

          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#176B45] disabled:opacity-50"
          >
            <FontAwesomeIcon
              icon={faRotateRight}
              className={isFetching ? "animate-spin" : ""}
            />
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        </div>
      )}

      {!isLoading && !isError && products?.length === 0 && (
        <div className="rounded-2xl border border-[#E9DFCE] bg-[#FFFCF8] p-8 text-center shadow-sm">
          <h2 className="text-lg font-bold text-[#064E3B]">
            No products in this category
          </h2>

          <p className="mt-2 text-sm text-[#806F59]">
            Try exploring another category.
          </p>
        </div>
      )}

      {!isLoading && !isError && products?.length > 0 && (
        <>
          <p className="mb-4 text-sm font-medium text-[#806F59]">
            Showing {products.length} products
          </p>

          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default CategoryProducts;
