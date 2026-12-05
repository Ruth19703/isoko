
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRotateRight,
  faTriangleExclamation,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";

import { useSelector } from "react-redux";
import useProducts from "./useProducts";
import ProductCard from "./ProductCard";

function ProductSkeleton({ isDark }) {
  return (
    <div
      className={`animate-pulse overflow-hidden rounded-2xl border ${
        isDark
          ? "border-[#53675B] bg-[#26372F]"
          : "border-[#E9DFCE] bg-[#FFFCF8]"
      }`}
    >
      <div
        className={`h-44 sm:h-48 lg:h-52 ${
          isDark ? "bg-[#53675B]/50" : "bg-[#E9DFCE]"
        }`}
      />

      <div className="space-y-3 p-3 sm:p-4">
        <div className="h-3 w-1/3 rounded bg-[#D6B98C]/60" />
        <div className="h-5 w-3/4 rounded bg-[#D6B98C]/60" />
        <div className="h-4 w-full rounded bg-[#D6B98C]/60" />
        <div className="h-4 w-2/3 rounded bg-[#D6B98C]/60" />
        <div className="h-10 w-full rounded-xl bg-[#D6B98C]/60" />
      </div>
    </div>
  );
}

function ProductGrid({ searchTerm = "", limit }) {
  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  const {
    data: products,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useProducts();

  const gridClasses =
    "grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-4";

  const cardStyle = isDark
    ? "border-[#53675B] bg-[#26372F]"
    : "border-[#E9DFCE] bg-[#FFFCF8]";

  const headingStyle = isDark ? "text-[#F5F0E6]" : "text-[#064E3B]";
  const mutedStyle = isDark ? "text-[#C5D0C7]" : "text-[#806F59]";

  if (isLoading) {
    return (
      <div className={gridClasses}>
        {Array.from({ length: limit || 8 }).map((_, index) => (
          <ProductSkeleton key={index} isDark={isDark} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className={`rounded-2xl border p-6 text-center shadow-sm sm:p-10 ${cardStyle}`}>
        <FontAwesomeIcon
          icon={faTriangleExclamation}
          className="mb-3 text-3xl text-[#B58A45]"
        />

        <h3 className={`text-lg font-bold ${headingStyle}`}>
          Unable to load products
        </h3>

        <p className={`mx-auto mt-2 max-w-md text-sm leading-6 ${mutedStyle}`}>
          {error?.message || "Something went wrong while loading products."}
        </p>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176B45] disabled:opacity-50"
        >
          <FontAwesomeIcon
            icon={faRotateRight}
            className={isFetching ? "animate-spin" : ""}
          />
          {isFetching ? "Retrying..." : "Try Again"}
        </button>
      </div>
    );
  }

  const search = searchTerm.trim().toLowerCase();

  const filteredProducts = (products || []).filter((product) => {
    return (
      product.title.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)
    );
  });

  const displayedProducts = limit
    ? filteredProducts.slice(0, limit)
    : filteredProducts;

  if (displayedProducts.length === 0) {
    return (
      <div className={`rounded-2xl border p-8 text-center shadow-sm sm:p-10 ${cardStyle}`}>
        <FontAwesomeIcon
          icon={faMagnifyingGlass}
          className="mb-3 text-3xl text-[#B58A45]"
        />

        <h3 className={`text-lg font-bold ${headingStyle}`}>
          No products found
        </h3>

        <p className={`mt-2 text-sm ${mutedStyle}`}>
          Try searching with another product name or category.
        </p>
      </div>
    );
  }

  return (
    <div className={gridClasses}>
      {displayedProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
