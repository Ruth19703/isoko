
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBasketShopping,
  faTruckFast,
  faTags,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

import Providers from "./app/Providers";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ProductGrid from "./features/products/ProductGrid";
import CartDrawer from "./features/cart/CartDrawer";

import Categories from "./pages/Categories";
import CategoryProducts from "./pages/CategoryProducts";

function IsokoDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [activePage, setActivePage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleNavigation = (page) => {
    setActivePage(page);
    setSelectedCategory("");
    setSearchValue("");
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setActivePage("category-products");
  };

  const handleBackToCategories = () => {
    setSelectedCategory("");
    setActivePage("categories");
  };

  const pageTitles = {
    orders: "My Orders",
    wishlist: "My Wishlist",
    settings: "Settings",
  };

  return (
    <div className="min-h-screen bg-[#E9DFCE] lg:flex">

      {/* Left Navigation */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activePage={
          activePage === "category-products"
            ? "categories"
            : activePage
        }
        onNavigate={handleNavigation}
      />

      {/* Main Content */}
      <div className="min-w-0 flex-1">

        <Header
          onMenuClick={() => setSidebarOpen(true)}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />

        <CartDrawer />

        <main className="w-full px-3 py-5 sm:px-5 lg:px-6">

          {/* Home Page */}
          {activePage === "home" && (
            <>
              {/* Hero Section */}
              <section className="relative overflow-hidden rounded-2xl bg-[#064E3B] p-6 text-[#E9DFCE] shadow-lg md:p-10">
                <div className="relative z-10 max-w-2xl">

                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#D6B98C]">
                    Welcome to Isoko
                  </p>

                  <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
                    Your Favourite Marketplace, All in One Place.
                  </h1>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-[#E9DFCE]/80 md:text-base">
                    Discover quality products, explore everyday
                    essentials and enjoy convenient shopping.
                  </p>

                  <button
                    onClick={() => handleNavigation("products")}
                    className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#D6B98C] px-6 py-3 font-bold text-[#064E3B] transition hover:bg-[#B58A45]"
                  >
                    Explore Products
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>

                </div>

                <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full border-[35px] border-[#D6B98C]/10" />
                <div className="pointer-events-none absolute -bottom-32 right-20 h-80 w-80 rounded-full bg-[#176B45]/50" />
              </section>

              {/* Benefits */}
              <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <div className="flex items-center gap-4 rounded-xl border border-[#D6B98C] bg-[#F2EBDD] p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#064E3B] text-xl text-[#D6B98C]">
                    <FontAwesomeIcon icon={faBasketShopping} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#064E3B]">
                      Quality Products
                    </h3>
                    <p className="mt-1 text-sm text-[#806F59]">
                      Explore everyday essentials
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-[#D6B98C] bg-[#F2EBDD] p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#064E3B] text-xl text-[#D6B98C]">
                    <FontAwesomeIcon icon={faTruckFast} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#064E3B]">
                      Convenient Shopping
                    </h3>
                    <p className="mt-1 text-sm text-[#806F59]">
                      Shop from anywhere
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-[#D6B98C] bg-[#F2EBDD] p-4 sm:col-span-2 xl:col-span-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#064E3B] text-xl text-[#D6B98C]">
                    <FontAwesomeIcon icon={faTags} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#064E3B]">
                      Great Deals
                    </h3>
                    <p className="mt-1 text-sm text-[#806F59]">
                      Discover affordable products
                    </p>
                  </div>
                </div>

              </section>
            </>
          )}

          {/* All Products Page */}
          {(activePage === "home" || activePage === "products") && (
            <section className={activePage === "home" ? "mt-9" : ""}>

              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-[#B58A45]">
                    {activePage === "home"
                      ? "Explore our market"
                      : "Our marketplace"}
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold text-[#064E3B] md:text-3xl">
                    {activePage === "home"
                      ? "Discover Products"
                      : "All Products"}
                  </h2>

                  <p className="mt-2 text-sm text-[#806F59]">
                    Browse our complete product collection.
                  </p>
                </div>

                <button
                  onClick={() => handleNavigation("categories")}
                  className="inline-flex items-center gap-2 self-start rounded-lg border border-[#064E3B] px-4 py-2 text-sm font-bold text-[#064E3B] transition hover:bg-[#064E3B] hover:text-[#E9DFCE] sm:self-auto"
                >
                  <FontAwesomeIcon icon={faTags} />
                  Browse Categories
                </button>
              </div>

              {/* Mobile Search */}
              <div className="mb-5 md:hidden">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(event) =>
                    setSearchValue(event.target.value)
                  }
                  placeholder="Search products..."
                  className="w-full rounded-xl border border-[#D6B98C] bg-[#F2EBDD] px-4 py-3 text-[#064E3B] outline-none focus:border-[#064E3B]"
                />
              </div>

              <ProductGrid searchTerm={searchValue} />
            </section>
          )}

          {/* Categories Page */}
          {activePage === "categories" && (
            <Categories onSelectCategory={handleSelectCategory} />
          )}

          {/* Selected Category Products */}
          {activePage === "category-products" && (
            <CategoryProducts
              category={selectedCategory}
              onBack={handleBackToCategories}
            />
          )}

          {/* Other Navigation Pages */}
          {pageTitles[activePage] && (
            <section className="rounded-2xl bg-[#F2EBDD] p-8 text-center">
              <h1 className="text-2xl font-extrabold text-[#064E3B]">
                {pageTitles[activePage]}
              </h1>

              <p className="mt-3 text-[#806F59]">
                This section is not included in the current workshop
                requirements yet.
              </p>
            </section>
          )}

          {/* Footer */}
          <footer className="mt-12 border-t border-[#D6B98C] py-6 text-center">
            <h3 className="text-lg font-extrabold tracking-widest text-[#064E3B]">
              ISOKO
            </h3>

            <p className="mt-2 text-sm text-[#806F59]">
              Your marketplace. Your choice.
            </p>

            <p className="mt-3 text-xs text-[#806F59]">
              © 2026 Isoko Marketplace. All rights reserved.
            </p>
          </footer>

        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Providers>
      <IsokoDashboard />
    </Providers>
  );
}

export default App;
