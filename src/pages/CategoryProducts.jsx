
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faRotateRight,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

import { fetchProductsByCategory } from "../api/products";
import ProductCard from "../features/products/ProductCard";

function CategoryProducts({ category, onBack }) {
  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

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

  const cardStyle = isDark
    ? "border-[#53675B] bg-[#26372F]"
    : "border-[#E9DFCE] bg-[#FFFCF8]";

  const headingStyle = isDark ? "text-[#F5F0E6]" : "text-[#064E3B]";
  const mutedStyle = isDark ? "text-[#C5D0C7]" : "text-[#806F59]";

  return (
    <section className="w-full min-w-0">
      {/* Back Button */}
      <button
        onClick={onBack}
        className={`mb-5 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-bold transition hover:text-[#D6B98C] focus:outline-none focus:ring-2 focus:ring-[#B58A45] sm:mb-7 ${
          isDark
            ? "text-[#F5F0E6] hover:bg-[#26372F]"
            : "text-[#064E3B] hover:bg-[#E9DFCE]"
        }`}
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        Back to Categories
      </button>

      {/* Category Heading */}
      <div className="mb-6 sm:mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D6B98C] sm:text-sm">
          Explore Isoko
        </p>

        <h1 className={`mt-2 break-words text-2xl font-extrabold capitalize sm:text-3xl ${headingStyle}`}>
          {categoryTitle}
        </h1>

        <p className={`mt-2 text-sm leading-6 sm:text-base ${mutedStyle}`}>
          Discover products available in this category.
        </p>

        <div className="mt-4 h-1 w-16 rounded-full bg-[#B58A45]" />
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className={`animate-pulse overflow-hidden rounded-2xl border ${cardStyle}`}
            >
              <div
                className={`h-44 sm:h-48 lg:h-52 ${
                  isDark ? "bg-[#53675B]/50" : "bg-[#D6B98C]/40"
                }`}
              />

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

      {/* Error State */}
      {isError && (
        <div className={`rounded-2xl border p-6 text-center shadow-sm sm:p-10 ${cardStyle}`}>
          <FontAwesomeIcon
            icon={faTriangleExclamation}
            className="mb-4 text-3xl text-[#B58A45]"
          />

          <h2 className={`text-lg font-bold sm:text-xl ${headingStyle}`}>
            Unable to load products
          </h2>

          <p className={`mt-2 text-sm ${mutedStyle}`}>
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

      {/* Empty State */}
      {!isLoading && !isError && products?.length === 0 && (
        <div className={`rounded-2xl border p-8 text-center shadow-sm ${cardStyle}`}>
          <h2 className={`text-lg font-bold ${headingStyle}`}>
            No products in this category
          </h2>

          <p className={`mt-2 text-sm ${mutedStyle}`}>
            Try exploring another category.
          </p>
        </div>
      )}

      {/* Products */}
      {!isLoading && !isError && products?.length > 0 && (
        <>
          <p className={`mb-4 text-sm font-medium ${mutedStyle}`}>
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
