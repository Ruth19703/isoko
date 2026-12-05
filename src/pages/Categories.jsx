
import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLayerGroup,
  faArrowRight,
  faRotateRight,
  faTriangleExclamation,
  faMagnifyingGlass,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import { useSelector } from "react-redux";
import useCategories from "../features/products/useCategories";

const categoryDescriptions = {
  beauty: "Discover beauty, skincare and personal care essentials.",
  fragrances: "Find fragrances and scents for every occasion.",
  furniture: "Make your living spaces comfortable and beautiful.",
  groceries: "Shop everyday groceries and household essentials.",
  "home-decoration": "Give your home a fresh and stylish look.",
  "kitchen-accessories": "Everything you need for your kitchen.",
  laptops: "Explore computers for work, study and creativity.",
  smartphones: "Discover smartphones and mobile technology.",
  tablets: "Explore tablets for work and entertainment.",
};

const categoryAccents = [
  "bg-[#E8F1E9] text-[#064E3B]",
  "bg-[#F4D84A]/25 text-[#064E3B]",
  "bg-[#DCE9DF] text-[#167354]",
  "bg-[#FFF2CC] text-[#806F30]",
];

function Categories({ onSelectCategory }) {
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: categories,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useCategories();

  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  const headingStyle = isDark
    ? "text-[#F4D84A]"
    : "text-[#064E3B]";

  const mutedStyle = isDark
    ? "text-[#C5D0C7]"
    : "text-[#68776D]";

  const surfaceStyle = isDark
    ? "border-[#315447] bg-[#1D382E]"
    : "border-[#DCE9DF] bg-white";

  const inputStyle = isDark
    ? "border-[#315447] bg-[#1D382E] text-[#FFFBEA] placeholder:text-[#AFC4B6] focus:border-[#F4D84A] focus:ring-[#F4D84A]/20"
    : "border-[#167354] bg-[#FFFCF8] text-[#302B29] placeholder:text-[#806F59] focus:border-[#064E3B] focus:ring-[#167354]/15";

  // FILTER CATEGORIES
  const filteredCategories = useMemo(() => {
    if (!categories) return [];

    const search = searchTerm.trim().toLowerCase();

    if (!search) return categories;

    return categories.filter((category) => {
      const name =
        typeof category === "string"
          ? category
          : category.name;

      const slug =
        typeof category === "string"
          ? category
          : category.slug;

      return (
        name?.toLowerCase().includes(search) ||
        slug?.toLowerCase().includes(search)
      );
    });
  }, [categories, searchTerm]);

  // LOADING STATE
  if (isLoading) {
    return (
      <section className="w-full min-w-0 pt-6">
        <div className="mb-8 space-y-3">
          <div className="h-3 w-28 animate-pulse rounded bg-[#D6B98C]/60" />
          <div className="h-9 w-64 max-w-full animate-pulse rounded bg-[#D6B98C]/60" />
          <div className="h-4 w-80 max-w-full animate-pulse rounded bg-[#D6B98C]/60" />
        </div>

        <div className="mb-7 h-12 animate-pulse rounded-xl bg-[#D6B98C]/30" />

        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className={`h-52 animate-pulse rounded-3xl ${
                isDark ? "bg-[#315447]" : "bg-[#E8F1E9]"
              }`}
            />
          ))}
        </div>
      </section>
    );
  }

  // ERROR STATE
  if (isError) {
    return (
      <div className={`rounded-3xl border p-8 text-center ${surfaceStyle}`}>
        <FontAwesomeIcon
          icon={faTriangleExclamation}
          className="mb-4 text-3xl text-[#B93632]"
        />

        <h2 className={`text-xl font-bold ${headingStyle}`}>
          Unable to load categories
        </h2>

        <p className={`mt-2 text-sm ${mutedStyle}`}>
          Please check your internet connection and try again.
        </p>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176B45] disabled:opacity-50"
        >
          <FontAwesomeIcon
            icon={faRotateRight}
            className={isFetching ? "animate-spin" : ""}
          />

          {isFetching ? "Loading..." : "Try Again"}
        </button>
      </div>
    );
  }

  return (
    <section className="w-full min-w-0 pt-6">

      {/* PAGE HEADING - NO BANNER */}
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#167354]">
          Isoko Marketplace
        </p>

        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className={`text-2xl font-extrabold sm:text-3xl ${headingStyle}`}>
              Shop by Category
            </h1>

            <p className={`mt-2 text-sm ${mutedStyle}`}>
              Explore our collections and discover products for your everyday needs.
            </p>
          </div>

          <span className="rounded-full bg-[#F4D84A]/25 px-4 py-2 text-sm font-bold text-[#064E3B]">
            {categories?.length || 0} Categories
          </span>
        </div>
      </div>

      {/* CATEGORY SEARCH */}
      <div className="mb-7">
        <div className="relative">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm ${
              isDark ? "text-[#F4D84A]" : "text-[#806F59]"
            }`}
          />

          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search categories..."
            aria-label="Search categories"
            className={`w-full rounded-xl border py-3.5 pl-11 pr-12 text-sm outline-none transition focus:ring-4 ${inputStyle}`}
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear category search"
              className={`absolute right-4 top-1/2 -translate-y-1/2 transition ${
                isDark
                  ? "text-[#F4D84A] hover:text-white"
                  : "text-[#167354] hover:text-[#064E3B]"
              }`}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className={`text-xs ${mutedStyle}`}>
            Showing {filteredCategories.length} of {categories?.length || 0} categories
          </p>

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="text-xs font-bold text-[#167354] transition hover:text-[#064E3B] hover:underline"
            >
              Clear search
            </button>
          )}
        </div>
      </div>

      {/* CATEGORY CARDS */}
      {filteredCategories.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filteredCategories.map((category, index) => {
            const categoryName =
              typeof category === "string"
                ? category
                : category.name;

            const categorySlug =
              typeof category === "string"
                ? category
                : category.slug;

            const description =
              categoryDescriptions[categorySlug] ||
              `Explore our ${categoryName} collection and discover products you may love.`;

            const accent =
              categoryAccents[index % categoryAccents.length];

            return (
              <button
                key={categorySlug}
                onClick={() => onSelectCategory(categorySlug)}
                className={`group relative flex min-h-52 flex-col overflow-hidden rounded-2xl border p-5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#167354] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#167354] sm:p-6 ${surfaceStyle}`}
              >
                {/* CARD TOP */}
                <div className="flex w-full items-start justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl transition duration-300 group-hover:scale-110 ${accent}`}
                  >
                    <FontAwesomeIcon icon={faLayerGroup} />
                  </div>

                  <span className={`text-xs font-bold tracking-widest ${mutedStyle}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* CATEGORY DETAILS */}
                <div className="mt-7 w-full">
                  <h3 className={`text-lg font-extrabold capitalize ${headingStyle}`}>
                    {categoryName}
                  </h3>

                  <p className={`mt-2 min-h-10 text-sm leading-5 ${mutedStyle}`}>
                    {description}
                  </p>
                </div>

                {/* CARD FOOTER */}
                <div
                  className={`mt-5 flex w-full items-center justify-between border-t pt-4 ${
                    isDark
                      ? "border-[#315447]"
                      : "border-[#DCE9DF]"
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-[#167354]">
                    Explore collection
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#064E3B] text-sm text-white transition group-hover:translate-x-1 group-hover:bg-[#176B45]">
                    <FontAwesomeIcon icon={faArrowRight} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className={`rounded-2xl border p-10 text-center ${surfaceStyle}`}>
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className={`text-3xl ${mutedStyle}`}
          />

          <h3 className={`mt-4 text-lg font-bold ${headingStyle}`}>
            No matching categories found
          </h3>

          <p className={`mt-2 text-sm ${mutedStyle}`}>
            Try searching with another category name.
          </p>

          <button
            onClick={() => setSearchTerm("")}
            className="mt-5 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176B45]"
          >
            Clear Search
          </button>
        </div>
      )}
    </section>
  );
}

export default Categories;
