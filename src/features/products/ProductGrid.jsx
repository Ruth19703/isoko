
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRotateRight,
  faBoxOpen,
  faTriangleExclamation,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";

import useProducts from "./useProducts";
import ProductCard from "./ProductCard";

function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl bg-[#E9DFCE] shadow-sm">
      <div className="h-52 bg-[#D6B98C]/50" />
      <div className="space-y-4 p-4">
        <div className="h-3 w-1/3 rounded bg-[#D6B98C]" />
        <div className="h-5 w-3/4 rounded bg-[#D6B98C]" />
        <div className="h-4 w-full rounded bg-[#D6B98C]" />
        <div className="h-4 w-2/3 rounded bg-[#D6B98C]" />
        <div className="h-6 w-1/2 rounded bg-[#D6B98C]" />
        <div className="h-11 w-full rounded-xl bg-[#D6B98C]" />
      </div>
    </div>
  );
}

function ProductGrid({ searchTerm = "", limit }) {
  const {
    data: products,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useProducts();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: limit || 8 }).map((_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl bg-[#FFFCF8] p-8 text-center shadow-sm">
        <FontAwesomeIcon
          icon={faTriangleExclamation}
          className="mb-3 text-3xl text-[#B58A45]"
        />

        <h3 className="text-lg font-bold text-[#064E3B]">
          Unable to load products
        </h3>

        <p className="mt-2 text-sm text-[#493326]">
          {error?.message || "Something went wrong while loading products."}
        </p>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3 font-semibold text-white transition hover:bg-[#176B45] disabled:opacity-50"
        >
          <FontAwesomeIcon
            icon={faRotateRight}
            className={isFetching ? "animate-spin" : ""}
          />
          Try Again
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
      <div className="rounded-2xl bg-[#FFFCF8] p-10 text-center shadow-sm">
        <FontAwesomeIcon
          icon={faMagnifyingGlass}
          className="mb-3 text-3xl text-[#B58A45]"
        />

        <h3 className="text-lg font-bold text-[#064E3B]">
          No products found
        </h3>

        <p className="mt-2 text-sm text-[#493326]">
          Try searching with another product name or category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {displayedProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
