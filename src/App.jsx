import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faBasketShopping,
  faTruckFast,
  faTags,
  faArrowRight,
  faMagnifyingGlass,
  faCircleInfo,
  faCartShopping,
} from "@fortawesome/free-solid-svg-icons";

import Providers from "./app/Providers";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ProductGrid from "./features/products/ProductGrid";
import CartDrawer from "./features/cart/CartDrawer";
import Categories from "./pages/Categories";
import CategoryProducts from "./pages/CategoryProducts";
import { cartOpened, cartClosed } from "./features/ui/uiSlice";

function IsokoDashboard() {
  const dispatch = useDispatch();
  const cartOpen = useSelector((state) => state.ui.cartOpen);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [activePage, setActivePage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showOrderNotice, setShowOrderNotice] = useState(false);

  const handleNavigation = (page) => {
    dispatch(cartClosed());

    if (page === "orders") {
      setShowOrderNotice(true);
      return;
    }

    setShowOrderNotice(false);
    setActivePage(page);
    setSelectedCategory("");
    setSearchValue("");
  };

  const handleSelectCategory = (category) => {
    dispatch(cartClosed());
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

  const handleViewCart = () => {
    setShowOrderNotice(false);
    dispatch(cartOpened());
  };

  return (
    <div className="min-h-screen w-full bg-[#F5F0E6]">
      <Header
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      <div className="flex min-h-[calc(100vh-68px)] w-full">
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
          {/* Hamburger and Mobile Search */}
          <div className="flex flex-wrap items-center gap-3 px-3 py-3 sm:px-5 lg:px-7">
            <button
              onClick={toggleSidebar}
              aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
              aria-expanded={sidebarOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#064E3B] text-lg text-white shadow-sm transition hover:bg-[#176B45]"
            >
              <FontAwesomeIcon icon={faBars} />
            </button>

            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[#D6B98C] bg-white px-3 py-3 text-[#493326] md:hidden">
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="text-[#806F59]"
              />

              <input
                type="text"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[#806F59]"
              />
            </div>
          </div>

          {/* Full Page Cart or Main Content */}
          {cartOpen ? (
            <div className="mx-auto w-full max-w-[1800px] px-3 pb-8 sm:px-5 lg:px-7">
              <CartDrawer />
            </div>
          ) : (
            <main className="mx-auto w-full max-w-[1800px] px-3 pb-8 sm:px-5 lg:px-7">
              {/* Home Page */}
              {activePage === "home" && (
                <>
                  <section className="mb-6 grid items-center gap-6 overflow-hidden rounded-2xl bg-[#064E3B] p-5 text-[#FFFCF8] shadow-md sm:p-7 md:grid-cols-2 md:p-10">
                    <div>
                      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D6B98C] sm:text-sm">
                        Welcome to Isoko
                      </p>

                      <h1 className="mb-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                        Your Marketplace, Your Choice.
                      </h1>

                      <p className="mb-6 max-w-lg text-sm leading-6 text-[#F5F0E6]/80 sm:text-base">
                        Discover quality products, explore categories,
                        and enjoy a simple shopping experience.
                      </p>

                      <button
                        onClick={() => setActivePage("products")}
                        className="inline-flex items-center gap-3 rounded-xl bg-[#D6B98C] px-5 py-3 text-sm font-bold text-[#064E3B] shadow-sm transition hover:bg-[#F5F0E6] sm:text-base"
                      >
                        Explore Products
                        <FontAwesomeIcon icon={faArrowRight} />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-[#176B45] p-4 sm:p-5">
                        <FontAwesomeIcon
                          icon={faBasketShopping}
                          className="mb-4 text-2xl text-[#D6B98C] sm:text-3xl"
                        />
                        <h3 className="text-sm font-bold sm:text-base">
                          Quality Products
                        </h3>
                        <p className="mt-2 text-xs leading-5 text-white/75 sm:text-sm">
                          Explore different products.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-[#176B45] p-4 sm:p-5">
                        <FontAwesomeIcon
                          icon={faTruckFast}
                          className="mb-4 text-2xl text-[#D6B98C] sm:text-3xl"
                        />
                        <h3 className="text-sm font-bold sm:text-base">
                          Easy Shopping
                        </h3>
                        <p className="mt-2 text-xs leading-5 text-white/75 sm:text-sm">
                          Add items to your cart anytime.
                        </p>
                      </div>

                      <div className="col-span-2 rounded-2xl border border-white/10 bg-[#176B45] p-4 sm:p-5">
                        <FontAwesomeIcon
                          icon={faTags}
                          className="mb-3 text-2xl text-[#D6B98C] sm:text-3xl"
                        />
                        <h3 className="text-sm font-bold sm:text-base">
                          Explore Categories
                        </h3>
                        <p className="mt-2 text-xs leading-5 text-white/75 sm:text-sm">
                          Find products based on your interests.
                        </p>
                      </div>
                    </div>
                  </section>

                  <section className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
                    <div className="rounded-2xl border border-[#E9DFCE] bg-[#FFFCF8] p-4 shadow-sm sm:p-5">
                      <h3 className="font-bold text-[#064E3B]">
                        Browse Products
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#493326]">
                        View the available products in our marketplace.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#E9DFCE] bg-[#FFFCF8] p-4 shadow-sm sm:p-5">
                      <h3 className="font-bold text-[#064E3B]">
                        Shop by Category
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#493326]">
                        Choose a category to discover related products.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#E9DFCE] bg-[#FFFCF8] p-4 shadow-sm sm:p-5 sm:col-span-2 lg:col-span-1">
                      <h3 className="font-bold text-[#064E3B]">
                        Manage Your Cart
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#493326]">
                        Add, remove, or update items before checkout.
                      </p>
                    </div>
                  </section>
                </>
              )}

              {/* Products */}
              {(activePage === "home" || activePage === "products") && (
                <section>
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#B58A45]">
                        Discover
                      </p>

                      <h2 className="text-xl font-extrabold text-[#064E3B] sm:text-2xl">
                        {activePage === "home"
                          ? "Featured Products"
                          : "All Products"}
                      </h2>

                      <p className="mt-1 text-sm text-[#806F59]">
                        Discover products available in our marketplace.
                      </p>
                    </div>

                    {activePage === "home" && (
                      <button
                        onClick={() => setActivePage("products")}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-[#064E3B] transition hover:bg-[#E9DFCE]"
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

              {/* Categories */}
              {activePage === "categories" && (
                <Categories onSelectCategory={handleSelectCategory} />
              )}

              {/* Selected Category */}
              {activePage === "category-products" && (
                <CategoryProducts
                  category={selectedCategory}
                  onBack={handleBackToCategories}
                />
              )}

              <footer className="mt-10 border-t border-[#D6B98C]/50 py-6 text-center text-xs text-[#806F59] sm:text-sm">
                © {new Date().getFullYear()} Isoko Marketplace. All rights reserved.
              </footer>
            </main>
          )}
        </div>
      </div>

      {/* My Orders Notice */}
      {showOrderNotice && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-notice-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E9DFCE] bg-[#FFFCF8] p-6 shadow-2xl sm:p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F0E9DC] text-2xl text-[#064E3B]">
              <FontAwesomeIcon icon={faCircleInfo} />
            </div>

            <div className="mt-5 text-center">
              <h2
                id="order-notice-title"
                className="text-xl font-extrabold text-[#064E3B] sm:text-2xl"
              >
                Complete Your Purchase First
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#806F59] sm:text-base">
                You don't have any orders yet. Orders become available after
                a purchase transaction has been completed and confirmed.
                Please add your preferred products to your cart and proceed
                with the purchase process. Your order details will appear
                here once your transaction is confirmed.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleViewCart}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#176B45]"
              >
                <FontAwesomeIcon icon={faCartShopping} />
                View Shopping Cart
              </button>

              <button
                onClick={() => setShowOrderNotice(false)}
                className="flex-1 rounded-xl border border-[#D6B98C] bg-[#F5F0E6] px-4 py-3 text-sm font-bold text-[#493326] transition hover:bg-[#E9DFCE]"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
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