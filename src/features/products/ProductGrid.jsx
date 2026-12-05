
import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRotateRight,
  faTriangleExclamation,
  faMagnifyingGlass,
  faSliders,
  faXmark,
  faFilter,
} from "@fortawesome/free-solid-svg-icons";

import { useSelector } from "react-redux";
import useProducts from "./useProducts";
import ProductCard from "./ProductCard";

const RWF_RATE = 1300;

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

  const [localSearch, setLocalSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const gridClasses =
    "grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-4";

  const cardStyle = isDark
    ? "border-[#53675B] bg-[#26372F]"
    : "border-[#E9DFCE] bg-[#FFFCF8]";

  const headingStyle = isDark
    ? "text-[#F5F0E6]"
    : "text-[#064E3B]";

  const mutedStyle = isDark
    ? "text-[#C5D0C7]"
    : "text-[#806F59]";

  const inputStyle = isDark
    ? "border-[#53675B] bg-[#1D382E] text-[#F5F0E6] placeholder:text-[#C5D0C7]/60"
    : "border-[#E9DFCE] bg-white text-[#302B29] placeholder:text-[#806F59]/70";

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        (products || [])
          .map((product) => product.category)
          .filter(Boolean)
      ),
    ];

    return uniqueCategories.sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const combinedSearch = `${searchTerm} ${localSearch}`
      .trim()
      .toLowerCase();

    let result = (products || []).filter((product) => {
      const title = product.title || "";
      const description = product.description || "";
      const category = product.category || "";
      const brand = product.brand || "";

      const matchesSearch =
        !combinedSearch ||
        title.toLowerCase().includes(combinedSearch) ||
        description.toLowerCase().includes(combinedSearch) ||
        category.toLowerCase().includes(combinedSearch) ||
        brand.toLowerCase().includes(combinedSearch);

      const matchesCategory =
        selectedCategory === "all" ||
        category === selectedCategory;

      const priceInRWF = Number(product.price || 0) * RWF_RATE;

      const matchesMinPrice =
        minPrice === "" || priceInRWF >= Number(minPrice);

      const matchesMaxPrice =
        maxPrice === "" || priceInRWF <= Number(maxPrice);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesMinPrice &&
        matchesMaxPrice
      );
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      result.sort((a, b) =>
        (a.title || "").localeCompare(b.title || "")
      );
    }

    return result;
  }, [
    products,
    searchTerm,
    localSearch,
    selectedCategory,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  const clearFilters = () => {
    setLocalSearch("");
    setSelectedCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("default");
  };

  const hasActiveFilters =
    localSearch.trim() !== "" ||
    selectedCategory !== "all" ||
    minPrice !== "" ||
    maxPrice !== "" ||
    sortBy !== "default";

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
      <div
        className={`rounded-2xl border p-6 text-center shadow-sm sm:p-10 ${cardStyle}`}
      >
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

  const displayedProducts = limit
    ? filteredProducts.slice(0, limit)
    : filteredProducts;

  return (
    <section className="space-y-6">
      {/* Search and filters */}
      <div className={`rounded-2xl border p-4 shadow-sm sm:p-5 ${cardStyle}`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className={`flex items-center gap-2 font-bold ${headingStyle}`}>
              <FontAwesomeIcon icon={faSliders} />
              Find Your Products
            </div>

            <p className={`mt-1 text-xs ${mutedStyle}`}>
              Search and filter the marketplace to find what you need.
            </p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#B58A45] transition hover:bg-[#B58A45]/10"
            >
              <FontAwesomeIcon icon={faXmark} />
              Clear filters
            </button>
          )}
        </div>

        {/* Search */}
        <div className="relative">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className={`absolute left-4 top-1/2 -translate-y-1/2 ${mutedStyle}`}
          />

          <input
            type="search"
            value={localSearch}
            onChange={(event) => setLocalSearch(event.target.value)}
            placeholder="Search products, brands, descriptions..."
            className={`w-full rounded-xl border py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#167354] focus:ring-2 focus:ring-[#167354]/15 ${inputStyle}`}
          />
        </div>

        {/* Filters */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {/* Category */}
          <div>
            <label className={`mb-2 block text-xs font-bold ${mutedStyle}`}>
              Category
            </label>

            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className={`w-full rounded-xl border px-3 py-3 text-sm outline-none focus:border-[#167354] ${inputStyle}`}
            >
              <option value="all">All categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category
                    .replace(/-/g, " ")
                    .replace(/\b\w/g, (letter) => letter.toUpperCase())}
                </option>
              ))}
            </select>
          </div>

          {/* Minimum price */}
          <div>
            <label className={`mb-2 block text-xs font-bold ${mutedStyle}`}>
              Minimum price (RWF)
            </label>

            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="e.g. 5000"
              className={`w-full rounded-xl border px-3 py-3 text-sm outline-none focus:border-[#167354] ${inputStyle}`}
            />
          </div>

          {/* Maximum price */}
          <div>
            <label className={`mb-2 block text-xs font-bold ${mutedStyle}`}>
              Maximum price (RWF)
            </label>

            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="e.g. 50000"
              className={`w-full rounded-xl border px-3 py-3 text-sm outline-none focus:border-[#167354] ${inputStyle}`}
            />
          </div>

          {/* Sorting */}
          <div>
            <label className={`mb-2 block text-xs font-bold ${mutedStyle}`}>
              Sort products
            </label>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className={`w-full rounded-xl border px-3 py-3 text-sm outline-none focus:border-[#167354] ${inputStyle}`}
            >
              <option value="default">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {minPrice !== "" &&
          maxPrice !== "" &&
          Number(minPrice) > Number(maxPrice) && (
            <p className="mt-3 text-xs font-semibold text-red-500">
              Minimum price cannot be greater than maximum price.
            </p>
          )}
      </div>

      {/* Results information */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className={`flex items-center gap-2 text-sm ${mutedStyle}`}>
          <FontAwesomeIcon icon={faFilter} />

          <span>
            Showing{" "}
            <strong className={headingStyle}>
              {displayedProducts.length}
            </strong>{" "}
            of{" "}
            <strong className={headingStyle}>
              {filteredProducts.length}
            </strong>{" "}
            matching products
          </span>
        </div>

        {selectedCategory !== "all" && (
          <span className="rounded-full bg-[#064E3B]/10 px-3 py-1 text-xs font-semibold text-[#167354]">
            {selectedCategory.replace(/-/g, " ")}
          </span>
        )}
      </div>

      {/* Products */}
      {displayedProducts.length > 0 ? (
        <div className={gridClasses}>
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className={`rounded-2xl border p-8 text-center shadow-sm sm:p-10 ${cardStyle}`}>
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="mb-3 text-3xl text-[#B58A45]"
          />

          <h3 className={`text-lg font-bold ${headingStyle}`}>
            No products found
          </h3>

          <p className={`mt-2 text-sm ${mutedStyle}`}>
            Try another search term or adjust your filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176B45]"
          >
            Clear all filters
          </button>
        </div>
      )}
    </section>
  );
}

export default ProductGrid;
