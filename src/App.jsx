
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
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

  const toggleSidebar = () => {
    setSidebarOpen((previousState) => !previousState);
  };

  return (
    <div className="flex min-h-screen w-full bg-[#E9DFCE]">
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

      <div className="min-w-0 flex-1">
        {/* Top Navbar */}
        <Header
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />

        {/* Hamburger Button Below Navbar */}
        <div className="px-3 py-3 sm:px-5 lg:px-6">
          <button
            onClick={toggleSidebar}
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            aria-expanded={sidebarOpen}
            className="rounded-lg bg-[#064E3B] px-4 py-3 text-xl text-[#E9DFCE] shadow-sm transition hover:bg-[#176B45]"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        <CartDrawer />

        <main className="w-full px-3 pb-6 sm:px-5 lg:px-6">
          {/* Home Page */}
          {activePage === "home" && (
            <>
              <section className="mb-6 grid items-center gap-6 rounded-2xl bg-[#064E3B] p-6 text-[#E9DFCE] md:grid-cols-2 md:p-10">
                <div>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#D6B98C]">
                    Welcome to Isoko
                  </p>

                  <h1 className="mb-4 text-3xl font-bold leading-tight md:text-5xl">
                    Your Marketplace, Your Choice.
                  </h1>

                  <p className="mb-6 max-w-lg text-sm leading-6 text-[#E9DFCE]/80 md:text-base">
                    Discover quality products, explore categories,
                    and enjoy a simple shopping experience.
                  </p>

                  <button
                    onClick={() => setActivePage("products")}
                    className="inline-flex items-center gap-3 rounded-xl bg-[#D6B98C] px-6 py-3 font-bold text-[#064E3B] transition hover:bg-[#E9DFCE]"
                  >
                    Explore Products
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#176B45] p-5">
                    <FontAwesomeIcon
                      icon={faBasketShopping}
                      className="mb-4 text-3xl text-[#D6B98C]"
                    />
                    <h3 className="font-bold">Quality Products</h3>
                    <p className="mt-2 text-sm text-[#E9DFCE]/75">
                      Explore different products.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#176B45] p-5">
                    <FontAwesomeIcon
                      icon={faTruckFast}
                      className="mb-4 text-3xl text-[#D6B98C]"
                    />
                    <h3 className="font-bold">Easy Shopping</h3>
                    <p className="mt-2 text-sm text-[#E9DFCE]/75">
                      Add items to your cart anytime.
                    </p>
                  </div>

                  <div className="col-span-2 rounded-2xl bg-[#176B45] p-5">
                    <FontAwesomeIcon
                      icon={faTags}
                      className="mb-3 text-3xl text-[#D6B98C]"
                    />
                    <h3 className="font-bold">Explore Categories</h3>
                    <p className="mt-2 text-sm text-[#E9DFCE]/75">
                      Find products based on your interests.
                    </p>
                  </div>
                </div>
              </section>

              <section className="mb-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-[#FFFCF8] p-5 shadow-sm">
                  <h3 className="font-bold text-[#064E3B]">
                    Browse Products
                  </h3>
                  <p className="mt-2 text-sm text-[#493326]">
                    View the available products in our marketplace.
                  </p>
                </div>

                <div className="rounded-xl bg-[#FFFCF8] p-5 shadow-sm">
                  <h3 className="font-bold text-[#064E3B]">
                    Shop by Category
                  </h3>
                  <p className="mt-2 text-sm text-[#493326]">
                    Choose a category to discover related products.
                  </p>
                </div>

                <div className="rounded-xl bg-[#FFFCF8] p-5 shadow-sm">
                  <h3 className="font-bold text-[#064E3B]">
                    Manage Your Cart
                  </h3>
                  <p className="mt-2 text-sm text-[#493326]">
                    Add, remove, or update items before checkout.
                  </p>
                </div>
              </section>
            </>
          )}

          {/* Products Page */}
          {(activePage === "home" || activePage === "products") && (
            <section>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-[#064E3B]">
                    {activePage === "home"
                      ? "Featured Products"
                      : "All Products"}
                  </h2>
                  <p className="mt-1 text-sm text-[#493326]">
                    Discover products available in our marketplace.
                  </p>
                </div>

                {activePage === "home" && (
                  <button
                    onClick={() => setActivePage("products")}
                    className="flex items-center gap-2 font-semibold text-[#064E3B] hover:text-[#B58A45]"
                  >
                    View All
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                )}
              </div>

              <ProductGrid
                searchTerm={searchValue}
                limit={activePage === "home" ? 12 : undefined}
              />
            </section>
          )}

          {/* Categories Page */}
          {activePage === "categories" && (
            <Categories onSelectCategory={handleSelectCategory} />
          )}

          {/* Products in Selected Category */}
          {activePage === "category-products" && (
            <CategoryProducts
              category={selectedCategory}
              onBack={handleBackToCategories}
            />
          )}

          {/* Orders Page */}
          {activePage === "orders" && (
            <section className="rounded-2xl bg-[#FFFCF8] p-8 text-center shadow-sm">
              <h2 className="text-2xl font-bold text-[#064E3B]">
                My Orders
              </h2>
              <p className="mt-3 text-[#493326]">
                Your order history will appear here.
              </p>
            </section>
          )}

          <footer className="mt-10 border-t border-[#064E3B]/15 py-5 text-center text-sm text-[#493326]">
            © {new Date().getFullYear()} Isoko Marketplace. All rights reserved.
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
