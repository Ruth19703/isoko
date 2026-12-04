
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRotateRight,
  faBoxOpen,
  faTriangleExclamation,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";

import { useProducts } from "./useProducts";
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

function ProductGrid({ searchTerm = "" }) {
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
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-[#E9DFCE] px-6 py-16 text-center">
        <FontAwesomeIcon
          icon={faTriangleExclamation}
          className="mb-4 text-4xl text-red-600"
        />

        <h3 className="text-xl font-bold text-[#064E3B]">
          Unable to load products
        </h3>

        <p className="mt-2 max-w-md text-sm text-[#665C4D]">
          {error?.message || "Something went wrong while fetching products."}
        </p>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="mt-5 flex items-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3 font-semibold text-[#E9DFCE] hover:bg-[#176B45] disabled:opacity-60"
        >
          <FontAwesomeIcon icon={faRotateRight} />
          {isFetching ? "Retrying..." : "Try Again"}
        </button>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-[#E9DFCE] py-16 text-center">
        <FontAwesomeIcon
          icon={faBoxOpen}
          className="mb-4 text-5xl text-[#B58A45]"
        />

        <h3 className="text-xl font-bold text-[#064E3B]">
          No products found
        </h3>

        <p className="mt-2 text-sm text-[#806F59]">
          Please check back later.
        </p>
      </div>
    );
  }

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.trim().toLowerCase();

    return (
      product.title.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)
    );
  });

  if (filteredProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-[#E9DFCE] px-6 py-16 text-center">
        <FontAwesomeIcon
          icon={faMagnifyingGlass}
          className="mb-4 text-5xl text-[#B58A45]"
        />

        <h3 className="text-xl font-bold text-[#064E3B]">
          No matching products
        </h3>

        <p className="mt-2 text-sm text-[#806F59]">
          We couldn't find products matching "{searchTerm}".
          Try another search.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
