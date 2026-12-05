
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faMagnifyingGlass,
  faXmark,
  faSliders,
  faRotateRight,
  faTriangleExclamation,
  faBoxOpen,
  faSort,
} from "@fortawesome/free-solid-svg-icons";

import { fetchProductsByCategory } from "../api/products";
import ProductCard from "../features/products/ProductCard";

const RWF_RATE = 1300;

function ProductSkeleton({ isDark }) {
  return (
    <div
      className={`animate-pulse overflow-hidden rounded-2xl border ${
        isDark
          ? "border-[#315447] bg-[#1D382E]"
          : "border-[#DCE9DF] bg-white"
      }`}
    >
      <div
        className={`h-44 ${
          isDark ? "bg-[#315447]" : "bg-[#E8F1E9]"
        }`}
      />

      <div className="space-y-3 p-4">
        <div className="h-3 w-1/3 rounded bg-[#D6B98C]/50" />
        <div className="h-5 w-3/4 rounded bg-[#D6B98C]/50" />
        <div className="h-4 w-full rounded bg-[#D6B98C]/50" />
        <div className="h-10 w-full rounded-xl bg-[#D6B98C]/50" />
      </div>
    </div>
  );
}

function CategoryProducts({ category, onBack }) {
  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["products", "category", category],
    queryFn: () => fetchProductsByCategory(category),
    enabled: Boolean(category),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  // THEME COLORS
  const headingColor = isDark
    ? "text-[#F4D84A]"
    : "text-[#064E3B]";

  const mutedColor = isDark
    ? "text-[#C8D9CE]"
    : "text-[#68776D]";

  // SEARCH FIELD: MATCHES THE ALL PRODUCTS PAGE
  const searchFieldStyle = isDark
    ? "border-[#315447] bg-[#1D382E] text-[#FFFBEA] placeholder:text-[#AFC4B6] focus:border-[#F4D84A] focus:ring-[#F4D84A]/20"
    : "border-[#167354] bg-[#FFFCF8] text-[#302B29] placeholder:text-[#806F59] focus:border-[#064E3B] focus:ring-[#167354]/15";

  // OTHER FILTER FIELDS
  const filterFieldStyle = isDark
    ? "border-[#315447] bg-[#1D382E] text-[#FFFBEA] placeholder:text-[#AFC4B6] focus:border-[#F4D84A] focus:ring-[#F4D84A]/20"
    : "border-[#DCE9DF] bg-white text-[#302B29] placeholder:text-[#87958A] focus:border-[#167354] focus:ring-[#167354]/15";

  // FILTER AND SORT PRODUCTS
  const filteredProducts = useMemo(() => {
    let result = [...products];

    const search = searchTerm.trim().toLowerCase();

    // SEARCH BY PRODUCT NAME, BRAND, DESCRIPTION OR CATEGORY
    if (search) {
      result = result.filter((product) => {
        const searchableText = [
          product.title,
          product.brand,
          product.description,
          product.category,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(search);
      });
    }

    // MINIMUM PRICE
    if (minPrice !== "") {
      result = result.filter(
        (product) =>
          Number(product.price || 0) * RWF_RATE >= Number(minPrice)
      );
    }

    // MAXIMUM PRICE
    if (maxPrice !== "") {
      result = result.filter(
        (product) =>
          Number(product.price || 0) * RWF_RATE <= Number(maxPrice)
      );
    }

    // SORTING
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "name":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;

      default:
        break;
    }

    return result;
  }, [products, searchTerm, minPrice, maxPrice, sortBy]);

  // CLEAR ALL FILTERS
  const clearFilters = () => {
    setSearchTerm("");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("recommended");
  };

  const hasFilters =
    searchTerm !== "" ||
    minPrice !== "" ||
    maxPrice !== "" ||
    sortBy !== "recommended";

  const invalidPriceRange =
    minPrice !== "" &&
    maxPrice !== "" &&
    Number(minPrice) > Number(maxPrice);

  // FORMAT CATEGORY NAME
  const categoryTitle = category
    ? category
        .split("-")
        .map(
          (word) =>
            word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ")
    : "Category";

  return (
    <section className="space-y-6 pt-6">
      {/* PAGE HEADING */}
      <div>
        <button
          onClick={onBack}
          className={`mb-5 inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
            isDark
              ? "border-[#315447] bg-[#1D382E] text-[#FFFBEA] hover:bg-[#315447]"
              : "border-[#DCE9DF] bg-white text-[#064E3B] hover:bg-[#E8F1E9]"
          }`}
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Back to Categories
        </button>

        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#167354]">
          Isoko Marketplace
        </p>

        <h1 className={`mt-2 text-2xl font-extrabold sm:text-3xl ${headingColor}`}>
          {categoryTitle}
        </h1>

        <p className={`mt-2 text-sm leading-6 ${mutedColor}`}>
          Discover products in this category and find exactly what you need.
        </p>
      </div>

      {/* SEARCH AND FILTER SECTION */}
      <div
        className={`rounded-2xl border p-4 shadow-sm sm:p-5 ${
          isDark
            ? "border-[#315447] bg-[#1D382E]"
            : "border-[#DCE9DF] bg-white"
        }`}
      >
        <div className="mb-4 flex items-center gap-2">
          <FontAwesomeIcon
            icon={faSliders}
            className="text-[#167354]"
          />

          <h2 className={`font-extrabold ${headingColor}`}>
            Find Your Products
          </h2>
        </div>

        <p className={`mb-4 text-sm ${mutedColor}`}>
          Search and filter products in this category.
        </p>

        {/* SEARCH INPUT */}
        <div className="relative">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className={`absolute left-5 top-1/2 -translate-y-1/2 ${
              isDark ? "text-[#F4D84A]" : "text-[#806F59]"
            }`}
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search products, brands, descriptions..."
            aria-label="Search products in this category"
            className={`w-full rounded-xl border py-3.5 pl-12 pr-12 text-sm outline-none transition focus:ring-4 ${searchFieldStyle}`}
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
              className="absolute right-5 top-1/2 -translate-y-1/2 text-[#167354] transition hover:text-[#064E3B]"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          )}
        </div>

        {/* FILTER CONTROLS */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {/* MINIMUM PRICE */}
          <div>
            <label
              htmlFor="category-min-price"
              className={`mb-2 block text-sm font-bold ${mutedColor}`}
            >
              Minimum Price (RWF)
            </label>

            <input
              id="category-min-price"
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="e.g. 5000"
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-4 ${filterFieldStyle}`}
            />
          </div>

          {/* MAXIMUM PRICE */}
          <div>
            <label
              htmlFor="category-max-price"
              className={`mb-2 block text-sm font-bold ${mutedColor}`}
            >
              Maximum Price (RWF)
            </label>

            <input
              id="category-max-price"
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="e.g. 50000"
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-4 ${filterFieldStyle}`}
            />
          </div>

          {/* SORT PRODUCTS */}
          <div>
            <label
              htmlFor="category-sort"
              className={`mb-2 block text-sm font-bold ${mutedColor}`}
            >
              Sort Products
            </label>

            <div className="relative">
              <FontAwesomeIcon
                icon={faSort}
                className={`absolute left-4 top-1/2 -translate-y-1/2 ${
                  isDark ? "text-[#F4D84A]" : "text-[#806F59]"
                }`}
              />

              <select
                id="category-sort"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className={`w-full appearance-none rounded-xl border py-3 pl-11 pr-4 text-sm outline-none transition focus:ring-4 ${filterFieldStyle}`}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* INVALID PRICE RANGE */}
        {invalidPriceRange && (
          <p className="mt-3 text-sm font-semibold text-[#B93632]">
            Minimum price cannot be greater than maximum price.
          </p>
        )}

        {/* FILTER FOOTER */}
        <div
          className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
            isDark ? "border-[#315447]" : "border-[#DCE9DF]"
          }`}
        >
          <p className={`text-sm ${mutedColor}`}>
            Showing{" "}
            <span className={`font-extrabold ${headingColor}`}>
              {invalidPriceRange ? 0 : filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className={`font-extrabold ${headingColor}`}>
              {products.length}
            </span>{" "}
            products
          </p>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#176B45]"
            >
              <FontAwesomeIcon icon={faRotateRight} />
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* LOADING SKELETONS */}
      {isLoading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <ProductSkeleton key={index} isDark={isDark} />
          ))}
        </div>
      )}

      {/* ERROR STATE */}
      {isError && !isLoading && (
        <div
          className={`rounded-2xl border p-8 text-center ${
            isDark
              ? "border-[#315447] bg-[#1D382E]"
              : "border-[#DCE9DF] bg-white"
          }`}
        >
          <FontAwesomeIcon
            icon={faTriangleExclamation}
            className="mb-4 text-3xl text-[#B93632]"
          />

          <h3 className={`text-lg font-extrabold ${headingColor}`}>
            Unable to Load Products
          </h3>

          <p className={`mx-auto mt-2 max-w-md text-sm ${mutedColor}`}>
            {error?.message ||
              "Something went wrong while loading this category."}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176B45] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FontAwesomeIcon
              icon={faRotateRight}
              className={isFetching ? "animate-spin" : ""}
            />

            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        </div>
      )}

      {/* EMPTY RESULTS */}
      {!isLoading &&
        !isError &&
        (invalidPriceRange || filteredProducts.length === 0) && (
          <div
            className={`rounded-2xl border p-10 text-center ${
              isDark
                ? "border-[#315447] bg-[#1D382E]"
                : "border-[#DCE9DF] bg-white"
            }`}
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F4D84A]/25 text-xl text-[#167354]">
              <FontAwesomeIcon icon={faBoxOpen} />
            </div>

            <h3 className={`text-lg font-extrabold ${headingColor}`}>
              No Products Found
            </h3>

            <p className={`mx-auto mt-2 max-w-md text-sm ${mutedColor}`}>
              {invalidPriceRange
                ? "Please correct your minimum and maximum price values."
                : "We couldn't find products matching your search or selected filters. Try changing your search or price range."}
            </p>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176B45]"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}

      {/* PRODUCT GRID */}
      {!isLoading &&
        !isError &&
        !invalidPriceRange &&
        filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
    </section>
  );
}

export default CategoryProducts;
