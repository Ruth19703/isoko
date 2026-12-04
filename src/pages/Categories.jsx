
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLayerGroup,
  faArrowRight,
  faRotateRight,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

import useCategories from "../features/products/useCategories";

function Categories({ onSelectCategory }) {
  const {
    data: categories,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useCategories();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-36 animate-pulse rounded-2xl bg-[#D6B98C]/50"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl bg-[#F2EBDD] p-8 text-center">
        <FontAwesomeIcon
          icon={faTriangleExclamation}
          className="mb-4 text-4xl text-red-600"
        />

        <h2 className="text-xl font-bold text-[#064E3B]">
          Unable to load categories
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
    );
  }

  return (
    <section>
      <div className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#B58A45]">
          Explore Isoko
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-[#064E3B]">
          Shop by Categories
        </h1>

        <p className="mt-2 text-[#806F59]">
          Choose a category to discover products you love.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories?.map((category) => {
          const categoryName =
            typeof category === "string" ? category : category.name;

          const categorySlug =
            typeof category === "string" ? category : category.slug;

          return (
            <button
              key={categorySlug}
              onClick={() => onSelectCategory(categorySlug)}
              className="group flex items-center justify-between rounded-2xl border border-[#D6B98C] bg-[#F2EBDD] p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#064E3B] hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#064E3B] text-xl text-[#D6B98C]">
                  <FontAwesomeIcon icon={faLayerGroup} />
                </div>

                <h2 className="font-bold capitalize text-[#064E3B]">
                  {categoryName}
                </h2>
              </div>

              <FontAwesomeIcon
                icon={faArrowRight}
                className="text-[#B58A45] transition group-hover:translate-x-1"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;
