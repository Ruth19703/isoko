
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLayerGroup,
  faArrowRight,
  faRotateRight,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

import { useSelector } from "react-redux";
import useCategories from "../features/products/useCategories";

function Categories({ onSelectCategory }) {
  const {
    data: categories,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useCategories();

  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  const cardStyle = isDark
    ? "border-[#53675B] bg-[#26372F]"
    : "border-[#E9DFCE] bg-[#FFFCF8]";

  const headingStyle = isDark ? "text-[#F5F0E6]" : "text-[#064E3B]";
  const mutedStyle = isDark ? "text-[#C5D0C7]" : "text-[#806F59]";

  if (isLoading) {
    return (
      <section>
        <div className="mb-6 space-y-3">
          <div className="h-3 w-28 animate-pulse rounded bg-[#D6B98C]/60" />
          <div className="h-8 w-56 animate-pulse rounded bg-[#D6B98C]/60" />
          <div className="h-4 w-72 max-w-full animate-pulse rounded bg-[#D6B98C]/60" />
        </div>

        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className={`h-24 animate-pulse rounded-2xl sm:h-28 ${
                isDark ? "bg-[#53675B]/50" : "bg-[#D6B98C]/40"
              }`}
            />
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <div className={`rounded-2xl border p-6 text-center shadow-sm sm:p-10 ${cardStyle}`}>
        <FontAwesomeIcon
          icon={faTriangleExclamation}
          className="mb-4 text-3xl text-[#B58A45]"
        />

        <h2 className={`text-lg font-bold sm:text-xl ${headingStyle}`}>
          Unable to load categories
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
    );
  }

  return (
    <section className="w-full min-w-0">
      <div className="mb-6 sm:mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D6B98C] sm:text-sm">
          Explore Isoko
        </p>

        <h1 className={`mt-2 text-2xl font-extrabold sm:text-3xl ${headingStyle}`}>
          Shop by Categories
        </h1>

        <p className={`mt-2 max-w-xl text-sm leading-6 sm:text-base ${mutedStyle}`}>
          Explore our product collections and choose a category to find what
          you need.
        </p>

        <div className="mt-4 h-1 w-16 rounded-full bg-[#B58A45]" />
      </div>

      {categories?.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-4">
          {categories.map((category) => {
            const categoryName =
              typeof category === "string" ? category : category.name;

            const categorySlug =
              typeof category === "string" ? category : category.slug;

            return (
              <button
                key={categorySlug}
                onClick={() => onSelectCategory(categorySlug)}
                className={`group flex min-h-24 min-w-0 items-center justify-between gap-3 rounded-2xl border p-4 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#B58A45] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B58A45] focus:ring-offset-2 sm:min-h-28 sm:gap-4 sm:p-5 ${
                  isDark
                    ? "border-[#53675B] bg-[#26372F] hover:bg-[#304438] focus:ring-offset-[#17211D]"
                    : "border-[#E9DFCE] bg-[#FFFCF8] hover:bg-[#F5F0E6] focus:ring-offset-[#F5F0E6]"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#064E3B] text-lg text-[#D6B98C] transition group-hover:bg-[#176B45] sm:h-12 sm:w-12">
                    <FontAwesomeIcon icon={faLayerGroup} />
                  </div>

                  <h2 className={`min-w-0 break-words text-sm font-bold capitalize leading-5 sm:text-base ${headingStyle}`}>
                    {categoryName}
                  </h2>
                </div>

                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="shrink-0 text-sm text-[#D6B98C] transition duration-300 group-hover:translate-x-1"
                />
              </button>
            );
          })}
        </div>
      ) : (
        <div className={`rounded-2xl border p-8 text-center ${cardStyle}`}>
          <p className={`font-semibold ${headingStyle}`}>
            No categories are available right now.
          </p>
        </div>
      )}
    </section>
  );
}

export default Categories;
