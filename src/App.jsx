
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBasketShopping,
  faArrowRight,
  faCircleInfo,
  faCartShopping,
  faChartLine,
  faBoxOpen,
  faCoins,
  faEnvelope,
  faPhone,
  faUser,
  faBullseye,
  faEye,
  faHeart,
  faShieldHalved,
  faTruckFast,
  faHeadset,
  faStore,
  faCheckCircle,
  faHandshake,
  faGlobe,
  faLightbulb,
  faStar,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import EntryPage from "./components/EntryPage";
import CartDrawer from "./features/cart/CartDrawer";

import Categories from "./pages/Categories";
import CategoryProducts from "./pages/CategoryProducts";
import ProductGrid from "./features/products/ProductGrid";

import { cartOpened, cartClosed } from "./features/ui/uiSlice";

const formatRWF = (amount) =>
  new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(amount || 0);

function IsokoDashboard() {
  const dispatch = useDispatch();

  const cartOpen = useSelector((state) => state.ui.cartOpen);
  const theme = useSelector((state) => state.ui.theme);
  const cartItems = useSelector((state) => state.cart.items || []);

  const isDark = theme === "dark";

  const textColor = isDark ? "text-[#FFFBEA]" : "text-[#302B29]";
  const mutedText = isDark ? "text-[#C8D9CE]" : "text-[#68776D]";

  const sectionCard = isDark
    ? "border-[#315447] bg-[#1D382E]"
    : "border-[#DCE9DF] bg-white";

  const [hasEntered, setHasEntered] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [activePage, setActivePage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showOrderNotice, setShowOrderNotice] = useState(false);

  useEffect(() => {
    localStorage.setItem("isoko-theme", theme);
  }, [theme]);

  // Calculate shopping statistics from actual Redux cart data.
  const cartAnalytics = useMemo(() => {
    const totalItems = cartItems.reduce(
      (total, item) => total + item.qty,
      0
    );

    const uniqueProducts = cartItems.length;

    const cartValue = cartItems.reduce(
      (total, item) => total + item.price * item.qty,
      0
    );

    const popularProducts = [...cartItems]
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 5);

    const highestQuantity = Math.max(
      ...popularProducts.map((item) => item.qty),
      1
    );

    return {
      totalItems,
      uniqueProducts,
      cartValue,
      popularProducts,
      highestQuantity,
    };
  }, [cartItems]);

  // MAIN NAVIGATION
  const handleNavigation = (page) => {
    dispatch(cartClosed());
    setShowOrderNotice(false);
    setSidebarOpen(false);

    if (page === "orders") {
      setShowOrderNotice(true);
      return;
    }

    // About and Contact are sections inside the Home page.
    if (page === "about" || page === "contact") {
      setActivePage("home");

      requestAnimationFrame(() => {
        document
          .getElementById(page)
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      });

      return;
    }

    // Products and Categories are separate pages.
    // Products no longer redirects to Categories.
    setActivePage(page);
    setSelectedCategory("");
    setSearchValue("");
  };

  // SELECT A CATEGORY
  const handleSelectCategory = (category) => {
    dispatch(cartClosed());
    setSelectedCategory(category);
    setActivePage("category-products");
    setSidebarOpen(false);
  };

  // RETURN TO CATEGORIES
  const handleBackToCategories = () => {
    setSelectedCategory("");
    setActivePage("categories");
  };

  // OPEN CART
  const handleViewCart = () => {
    setShowOrderNotice(false);
    dispatch(cartOpened());
  };

  // TEAM INFORMATION
  const teamMembers = [
    {
      name: "NIYOMUBYEYI Nadine",
      role: "Isoko Team",
      email: "nadine123@gmail.com",
      phone: "+250 78 987 654",
      description:
        "Part of the Isoko team, helping build a simple and convenient online shopping experience.",
      icon: faUser,
    },
    {
      name: "Ruth WARANYIYERETSE",
      role: "Isoko Team",
      email: "ruth@example.com",
      phone: "+250 78 123 4567",
      description:
        "Part of the Isoko team, supporting our goal of making product discovery and shopping easier.",
      icon: faUser,
    },
  ];

  if (!hasEntered) {
    return <EntryPage onEnter={() => setHasEntered(true)} />;
  }

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        isDark
          ? "bg-[#132820] text-[#FFFBEA]"
          : "bg-[#FFFBEA] text-[#302B29]"
      }`}
    >
      {/* FIXED HEADER */}
      <Header
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onToggleSidebar={() =>
          setSidebarOpen((previous) => !previous)
        }
      />

      {/* DESKTOP SIDEBAR HOVER AREA */}
      <div
        aria-hidden="true"
        onMouseEnter={() => setSidebarOpen(true)}
        className="fixed left-0 top-16 z-[85] hidden h-40 w-4 cursor-pointer sm:top-20 md:block"
      />

      {/* SIDEBAR */}
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() =>
          setSidebarOpen((previous) => !previous)
        }
        onClose={() => setSidebarOpen(false)}
        onHoverOpen={() => setSidebarOpen(true)}
        onHoverClose={() => setSidebarOpen(false)}
        activePage={
          activePage === "category-products"
            ? "categories"
            : activePage
        }
        onNavigate={handleNavigation}
      />

      {/* MAIN CONTENT */}
      <div className="min-h-screen pt-16 sm:pt-20">
        {cartOpen ? (
          <div className="mx-auto w-full max-w-[1800px] px-3 pb-8 sm:px-5 lg:px-7">
            <CartDrawer />
          </div>
        ) : (
          <main
            className={`mx-auto min-h-[calc(100vh-80px)] w-full max-w-[1800px] px-3 pb-8 transition-colors duration-300 sm:px-5 lg:px-7 ${textColor}`}
          >
            {/* HOME DASHBOARD */}
            {activePage === "home" && (
              <>
                {/* MARKET ANALYTICS */}
                <section className="mb-8 pt-6">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#167354]">
                        Isoko Marketplace
                      </p>

                      <h1
                        className={`text-2xl font-extrabold sm:text-3xl ${
                          isDark
                            ? "text-[#F4D84A]"
                            : "text-[#064E3B]"
                        }`}
                      >
                        Market Overview
                      </h1>

                      <p className={`mt-2 text-sm ${mutedText}`}>
                        A clear view of the shopping activity in your cart.
                      </p>
                    </div>

                    <button
                      onClick={handleViewCart}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#176B45]"
                    >
                      <FontAwesomeIcon icon={faCartShopping} />
                      View My Cart
                    </button>
                  </div>

                  {/* STATISTICS CARDS */}
                  <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                      {
                        title: "Items in cart",
                        value: cartAnalytics.totalItems,
                        description: "Total quantities added",
                        icon: faBasketShopping,
                      },
                      {
                        title: "Unique products",
                        value: cartAnalytics.uniqueProducts,
                        description: "Different products in your cart",
                        icon: faBoxOpen,
                      },
                      {
                        title: "Cart value",
                        value: formatRWF(cartAnalytics.cartValue),
                        description: "Current items subtotal",
                        icon: faCoins,
                      },
                      {
                        title: "Shopping activity",
                        value:
                          cartAnalytics.uniqueProducts > 0
                            ? "Active"
                            : "Waiting",
                        description: "Based on your current cart",
                        icon: faChartLine,
                      },
                    ].map((stat) => (
                      <div
                        key={stat.title}
                        className={`rounded-2xl border p-5 shadow-sm ${sectionCard}`}
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <span className={`text-sm font-medium ${mutedText}`}>
                            {stat.title}
                          </span>

                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4D84A]/20 text-[#167354]">
                            <FontAwesomeIcon icon={stat.icon} />
                          </span>
                        </div>

                        <p
                          className={`text-2xl font-extrabold sm:text-3xl ${
                            isDark
                              ? "text-[#F4D84A]"
                              : "text-[#064E3B]"
                          }`}
                        >
                          {stat.value}
                        </p>

                        <p className={`mt-2 text-xs ${mutedText}`}>
                          {stat.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* CART ACTIVITY */}
                  <div
                    className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${sectionCard}`}
                  >
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2
                          className={`text-lg font-extrabold ${
                            isDark
                              ? "text-[#F4D84A]"
                              : "text-[#064E3B]"
                          }`}
                        >
                          Cart Activity
                        </h2>

                        <p className={`mt-1 text-sm ${mutedText}`}>
                          Quantity of each product currently in your cart
                        </p>
                      </div>

                      <span className="rounded-full bg-[#F4D84A]/25 px-3 py-2 text-xs font-bold text-[#167354]">
                        Live cart data
                      </span>
                    </div>

                    {cartAnalytics.popularProducts.length > 0 ? (
                      <div className="space-y-5">
                        {cartAnalytics.popularProducts.map((item) => {
                          const percentage =
                            (item.qty / cartAnalytics.highestQuantity) * 100;

                          return (
                            <div key={item.id}>
                              <div className="mb-2 flex items-center justify-between gap-3">
                                <span
                                  className={`truncate text-sm font-semibold ${textColor}`}
                                >
                                  {item.title}
                                </span>

                                <span
                                  className={`shrink-0 text-sm font-bold ${
                                    isDark
                                      ? "text-[#F4D84A]"
                                      : "text-[#064E3B]"
                                  }`}
                                >
                                  {item.qty}{" "}
                                  {item.qty === 1 ? "item" : "items"}
                                </span>
                              </div>

                              <div
                                className={`h-3 overflow-hidden rounded-full ${
                                  isDark
                                    ? "bg-[#315447]"
                                    : "bg-[#E5EEE7]"
                                }`}
                              >
                                <div
                                  className="h-full rounded-full bg-[#167354] transition-all duration-500"
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div
                        className={`flex flex-col items-center justify-center rounded-xl px-4 py-10 text-center ${
                          isDark ? "bg-[#132820]" : "bg-[#F5F8F3]"
                        }`}
                      >
                        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#F4D84A]/25 text-xl text-[#167354]">
                          <FontAwesomeIcon icon={faBasketShopping} />
                        </div>

                        <h3
                          className={`font-bold ${
                            isDark
                              ? "text-[#F4D84A]"
                              : "text-[#064E3B]"
                          }`}
                        >
                          Your cart is empty
                        </h3>

                        <p className={`mt-2 max-w-sm text-sm ${mutedText}`}>
                          Add products to your shopping cart to see your
                          shopping activity and statistics here.
                        </p>

                        <button
                          onClick={() => handleNavigation("products")}
                          className="mt-5 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176B45]"
                        >
                          Explore Products
                        </button>
                      </div>
                    )}

                    <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#F4D84A]/20 p-4">
                      <FontAwesomeIcon
                        icon={faCircleInfo}
                        className="mt-1 text-[#167354]"
                      />

                      <p className="text-xs leading-5 text-[#52645A]">
                        These figures reflect your current shopping cart.
                        They do not represent completed purchases or total
                        marketplace sales.
                      </p>
                    </div>
                  </div>
                </section>

                {/* ABOUT ISOKO */}
                <section
                  id="about"
                  className={`mb-8 scroll-mt-24 rounded-2xl border p-6 shadow-sm sm:p-8 ${sectionCard}`}
                >
                  <div className="grid items-center gap-8 lg:grid-cols-2">
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#167354]">
                        Discover Isoko
                      </p>

                      <h2
                        className={`text-2xl font-extrabold sm:text-3xl ${
                          isDark
                            ? "text-[#F4D84A]"
                            : "text-[#064E3B]"
                        }`}
                      >
                        About Isoko
                      </h2>

                      <p className={`mt-4 text-sm leading-7 sm:text-base ${mutedText}`}>
                        Isoko is an online marketplace designed to make
                        shopping easier, more accessible, and more convenient.
                        It provides a place where customers can explore
                        different products, discover available categories,
                        and manage their shopping carts in one simple platform.
                      </p>

                      <p className={`mt-4 text-sm leading-7 sm:text-base ${mutedText}`}>
                        The name Isoko represents a marketplace: a place
                        where people discover products, compare choices, and
                        connect with shopping opportunities. Our platform
                        brings this familiar marketplace experience into a
                        simple digital environment.
                      </p>

                      <p className={`mt-4 text-sm leading-7 sm:text-base ${mutedText}`}>
                        We want to make online shopping feel organized and
                        straightforward. Whether customers are exploring
                        categories or reviewing their cart, Isoko aims to
                        provide a clear and friendly experience.
                      </p>

                      <button
                        onClick={() => handleNavigation("categories")}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176B45]"
                      >
                        Explore Categories
                        <FontAwesomeIcon icon={faArrowRight} />
                      </button>
                    </div>

                    <div
                      className={`rounded-2xl p-6 sm:p-8 ${
                        isDark ? "bg-[#132820]" : "bg-[#F5F8F3]"
                      }`}
                    >
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4D84A]/25 text-2xl text-[#167354]">
                        <FontAwesomeIcon icon={faBasketShopping} />
                      </div>

                      <h3
                        className={`text-xl font-extrabold ${
                          isDark
                            ? "text-[#F4D84A]"
                            : "text-[#064E3B]"
                        }`}
                      >
                        Shopping made simple
                      </h3>

                      <div className="mt-5 space-y-4">
                        {[
                          "Discover products in one marketplace.",
                          "Explore products through different categories.",
                          "Add products and manage your shopping cart.",
                          "Review prices, discounts, and delivery costs.",
                          "Enjoy a clear and organized shopping experience.",
                        ].map((feature, index) => (
                          <div key={feature} className="flex items-start gap-3">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F4D84A] text-xs font-extrabold text-[#064E3B]">
                              {index + 1}
                            </span>

                            <p className={`text-sm leading-6 ${mutedText}`}>
                              {feature}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* MISSION AND VISION */}
                <section className="mb-8 grid gap-5 md:grid-cols-2">
                  <div className={`rounded-2xl border p-6 shadow-sm sm:p-7 ${sectionCard}`}>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4D84A]/25 text-xl text-[#167354]">
                      <FontAwesomeIcon icon={faBullseye} />
                    </div>

                    <h3 className={`text-xl font-extrabold ${isDark ? "text-[#F4D84A]" : "text-[#064E3B]"}`}>
                      Our Mission
                    </h3>

                    <p className={`mt-3 text-sm leading-7 ${mutedText}`}>
                      Our mission is to simplify the shopping journey by
                      providing a convenient digital marketplace where
                      customers can discover products, explore categories,
                      organize their selections, and manage their shopping
                      carts with confidence.
                    </p>
                  </div>

                  <div className={`rounded-2xl border p-6 shadow-sm sm:p-7 ${sectionCard}`}>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4D84A]/25 text-xl text-[#167354]">
                      <FontAwesomeIcon icon={faEye} />
                    </div>

                    <h3 className={`text-xl font-extrabold ${isDark ? "text-[#F4D84A]" : "text-[#064E3B]"}`}>
                      Our Vision
                    </h3>

                    <p className={`mt-3 text-sm leading-7 ${mutedText}`}>
                      Our vision is to grow into a trusted and accessible
                      online marketplace that makes product discovery and
                      digital shopping easier for customers while creating
                      opportunities for a more connected shopping community.
                    </p>
                  </div>
                </section>

                {/* OUR CORE VALUES */}
                <section className="mb-8">
                  <div className="mb-5">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#167354]">
                      What guides us
                    </p>

                    <h2 className={`mt-2 text-2xl font-extrabold ${isDark ? "text-[#F4D84A]" : "text-[#064E3B]"}`}>
                      Our Core Values
                    </h2>

                    <p className={`mt-2 text-sm ${mutedText}`}>
                      The principles behind the Isoko shopping experience.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                      {
                        icon: faHeart,
                        title: "Customer First",
                        description:
                          "We value customers and aim to make every interaction simple and welcoming.",
                      },
                      {
                        icon: faShieldHalved,
                        title: "Trust",
                        description:
                          "We believe in clear information and an organized shopping experience.",
                      },
                      {
                        icon: faLightbulb,
                        title: "Innovation",
                        description:
                          "We use technology to make product discovery and cart management easier.",
                      },
                      {
                        icon: faHandshake,
                        title: "Connection",
                        description:
                          "We want to create meaningful connections between people and products.",
                      },
                    ].map((value) => (
                      <div key={value.title} className={`rounded-2xl border p-5 shadow-sm ${sectionCard}`}>
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4D84A]/25 text-lg text-[#167354]">
                          <FontAwesomeIcon icon={value.icon} />
                        </div>

                        <h3 className={`font-extrabold ${textColor}`}>
                          {value.title}
                        </h3>

                        <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
                          {value.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* HOW ISOKO WORKS */}
                <section className={`mb-8 rounded-2xl border p-6 shadow-sm sm:p-8 ${sectionCard}`}>
                  <div className="mb-7 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#167354]">
                      Easy shopping journey
                    </p>

                    <h2 className={`mt-2 text-2xl font-extrabold ${isDark ? "text-[#F4D84A]" : "text-[#064E3B]"}`}>
                      How Isoko Works
                    </h2>

                    <p className={`mx-auto mt-2 max-w-2xl text-sm leading-6 ${mutedText}`}>
                      Start exploring, find what you need, and organize your
                      selections through a few simple steps.
                    </p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        number: "01",
                        icon: faStore,
                        title: "Explore",
                        description:
                          "Enter the marketplace and discover available product categories.",
                      },
                      {
                        number: "02",
                        icon: faBasketShopping,
                        title: "Choose",
                        description:
                          "Browse products and select the items that interest you.",
                      },
                      {
                        number: "03",
                        icon: faCartShopping,
                        title: "Add to Cart",
                        description:
                          "Add products, adjust quantities, and review your selections.",
                      },
                      {
                        number: "04",
                        icon: faCheckCircle,
                        title: "Review",
                        description:
                          "Check your cart summary, discounts, and delivery costs.",
                      },
                    ].map((step) => (
                      <div key={step.number} className="text-center">
                        <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#064E3B] text-2xl text-[#F4D84A]">
                          <FontAwesomeIcon icon={step.icon} />
                        </div>

                        <p className="text-xs font-extrabold tracking-widest text-[#167354]">
                          STEP {step.number}
                        </p>

                        <h3 className={`mt-2 font-extrabold ${textColor}`}>
                          {step.title}
                        </h3>

                        <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* WHY CHOOSE ISOKO */}
                <section className="mb-8">
                  <div className="mb-5">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#167354]">
                      The Isoko experience
                    </p>

                    <h2 className={`mt-2 text-2xl font-extrabold ${isDark ? "text-[#F4D84A]" : "text-[#064E3B]"}`}>
                      Why Choose Isoko?
                    </h2>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {[
                      {
                        icon: faBoxOpen,
                        title: "Organized Categories",
                        description:
                          "Find products through organized categories that make browsing easier.",
                      },
                      {
                        icon: faTruckFast,
                        title: "Clear Cart Summary",
                        description:
                          "Review quantities, prices, discounts, and delivery fees before checkout.",
                      },
                      {
                        icon: faHeadset,
                        title: "Team Support",
                        description:
                          "Contact the Isoko team when you need information or assistance.",
                      },
                    ].map((benefit) => (
                      <div key={benefit.title} className={`rounded-2xl border p-6 shadow-sm ${sectionCard}`}>
                        <FontAwesomeIcon
                          icon={benefit.icon}
                          className="mb-4 text-2xl text-[#167354]"
                        />

                        <h3 className={`font-extrabold ${textColor}`}>
                          {benefit.title}
                        </h3>

                        <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
                          {benefit.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* OUR TEAM */}
                <section className="mb-8">
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#167354]">
                      The people behind Isoko
                    </p>

                    <h2 className={`mt-2 text-2xl font-extrabold ${isDark ? "text-[#F4D84A]" : "text-[#064E3B]"}`}>
                      Meet Our Team
                    </h2>

                    <p className={`mt-2 max-w-2xl text-sm leading-6 ${mutedText}`}>
                      Meet the team members you can contact for questions
                      and information about the Isoko marketplace.
                    </p>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    {teamMembers.map((member, index) => (
                      <div key={member.name} className={`rounded-2xl border p-6 shadow-sm sm:p-7 ${sectionCard}`}>
                        <div className="flex items-start gap-4">
                          <div
                            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl ${
                              index === 0
                                ? "bg-[#176B45] text-white"
                                : "bg-[#D6B98C] text-[#26372F]"
                            }`}
                          >
                            <FontAwesomeIcon icon={member.icon} />
                          </div>

                          <div>
                            <h3 className={`text-lg font-extrabold ${textColor}`}>
                              {member.name}
                            </h3>

                            <p className="mt-1 text-sm font-semibold text-[#167354]">
                              {member.role}
                            </p>
                          </div>
                        </div>

                        <p className={`mt-5 text-sm leading-7 ${mutedText}`}>
                          {member.description}
                        </p>

                        <div className={`mt-5 space-y-3 border-t pt-5 ${
                          isDark
                            ? "border-[#315447]"
                            : "border-[#DCE9DF]"
                        }`}>
                          <a
                            href={`mailto:${member.email}`}
                            className={`flex items-center gap-3 text-sm transition hover:text-[#167354] ${mutedText}`}
                          >
                            <FontAwesomeIcon
                              icon={faEnvelope}
                              className="w-4 text-[#167354]"
                            />
                            <span className="break-all">{member.email}</span>
                          </a>

                          <a
                            href={`tel:${member.phone.replace(/\s/g, "")}`}
                            className={`flex items-center gap-3 text-sm transition hover:text-[#167354] ${mutedText}`}
                          >
                            <FontAwesomeIcon
                              icon={faPhone}
                              className="w-4 text-[#167354]"
                            />
                            {member.phone}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* CONTACT ISOKO */}
                <section
                  id="contact"
                  className={`mb-8 scroll-mt-24 rounded-2xl border p-6 shadow-sm sm:p-8 ${sectionCard}`}
                >
                  <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#167354]">
                        Get in touch
                      </p>

                      <h2 className={`mt-2 text-2xl font-extrabold sm:text-3xl ${isDark ? "text-[#F4D84A]" : "text-[#064E3B]"}`}>
                        Contact Isoko
                      </h2>

                      <p className={`mt-4 text-sm leading-7 ${mutedText}`}>
                        We would love to hear from you. Whether you have a
                        question about our marketplace, need help navigating
                        the platform, or want more information about the
                        shopping experience, our team is here to help.
                      </p>

                      <p className={`mt-4 text-sm leading-7 ${mutedText}`}>
                        You can contact our team directly through email or
                        telephone using the contact information provided.
                        Choose the team member you would like to reach.
                      </p>

                      <div className={`mt-6 rounded-2xl p-5 ${
                        isDark ? "bg-[#132820]" : "bg-[#F5F8F3]"
                      }`}>
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4D84A]/25 text-lg text-[#167354]">
                            <FontAwesomeIcon icon={faHeadset} />
                          </div>

                          <div>
                            <h3 className={`font-extrabold ${textColor}`}>
                              Customer Assistance
                            </h3>

                            <p className={`mt-1 text-xs ${mutedText}`}>
                              Our team is ready to hear from you.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {teamMembers.map((member, index) => (
                        <div
                          key={`contact-${member.name}`}
                          className={`rounded-2xl border p-5 ${
                            isDark
                              ? "border-[#53675B] bg-[#26372F]"
                              : "border-[#E9DFCE] bg-[#FFFBEA]"
                          }`}
                        >
                          <div
                            className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
                              index === 0
                                ? "bg-[#176B45] text-white"
                                : "bg-[#D6B98C] text-[#26372F]"
                            }`}
                          >
                            <FontAwesomeIcon icon={faUser} />
                          </div>

                          <h3 className={`text-lg font-extrabold ${textColor}`}>
                            {member.name}
                          </h3>

                          <p className={`mb-5 mt-1 text-xs ${mutedText}`}>
                            {member.role}
                          </p>

                          <div className="space-y-4">
                            <a
                              href={`mailto:${member.email}`}
                              className={`flex items-start gap-3 text-sm transition hover:text-[#167354] ${mutedText}`}
                            >
                              <FontAwesomeIcon
                                icon={faEnvelope}
                                className="mt-1 text-[#167354]"
                              />
                              <span className="break-all">{member.email}</span>
                            </a>

                            <a
                              href={`tel:${member.phone.replace(/\s/g, "")}`}
                              className={`flex items-center gap-3 text-sm transition hover:text-[#167354] ${mutedText}`}
                            >
                              <FontAwesomeIcon
                                icon={faPhone}
                                className="text-[#167354]"
                              />
                              <span>{member.phone}</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`mt-8 grid gap-4 border-t pt-6 sm:grid-cols-2 ${
                    isDark
                      ? "border-[#315447]"
                      : "border-[#DCE9DF]"
                  }`}>
                    <div className="flex items-center gap-3">
                      <FontAwesomeIcon
                        icon={faLocationDot}
                        className="text-[#167354]"
                      />
                      <div>
                        <p className={`text-sm font-bold ${textColor}`}>
                          Location
                        </p>
                        <p className={`text-xs ${mutedText}`}>
                          Kigali, Rwanda
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <FontAwesomeIcon
                        icon={faGlobe}
                        className="text-[#167354]"
                      />
                      <div>
                        <p className={`text-sm font-bold ${textColor}`}>
                          Online Marketplace
                        </p>
                        <p className={`text-xs ${mutedText}`}>
                          Shopping made simple with Isoko
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* FINAL CALL TO ACTION */}
                <section className="mb-8 overflow-hidden rounded-2xl bg-[#064E3B] p-7 text-white shadow-sm sm:p-10">
                  <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                    <div className="max-w-2xl">
                      <div className="mb-3 flex items-center gap-2 text-[#F4D84A]">
                        <FontAwesomeIcon icon={faStar} />
                        <span className="text-xs font-bold uppercase tracking-[0.18em]">
                          Your marketplace experience
                        </span>
                      </div>

                      <h2 className="text-2xl font-extrabold sm:text-3xl">
                        Ready to Explore Isoko?
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-white/80">
                        Discover available categories, explore products,
                        and organize your shopping in one convenient place.
                        Start your Isoko shopping journey today.
                      </p>
                    </div>

                    <button
                      onClick={() => handleNavigation("products")}
                      className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#F4D84A] px-6 py-4 text-sm font-extrabold text-[#064E3B] transition hover:bg-[#FFF0A0]"
                    >
                      Explore Products
                      <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                  </div>
                </section>
              </>
            )}

            {/* ALL PRODUCTS */}
            {activePage === "products" && (
              <section className="space-y-6 pt-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#167354]">
                    Isoko Marketplace
                  </p>

                  <h1
                    className={`mt-2 text-2xl font-extrabold sm:text-3xl ${
                      isDark
                        ? "text-[#F4D84A]"
                        : "text-[#064E3B]"
                    }`}
                  >
                    All Products
                  </h1>

                  <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
                    Explore our marketplace, discover products, and find
                    exactly what you are looking for.
                  </p>
                </div>

                <ProductGrid searchTerm={searchValue} />
              </section>
            )}

            {/* CATEGORIES */}
            {activePage === "categories" && (
              <Categories onSelectCategory={handleSelectCategory} />
            )}

            {/* SELECTED CATEGORY */}
            {activePage === "category-products" && (
              <CategoryProducts
                category={selectedCategory}
                onBack={handleBackToCategories}
              />
            )}

            {/* FOOTER */}
            <footer
              className={`mt-10 border-t py-8 ${
                isDark
                  ? "border-[#315447] text-[#AFC4B6]"
                  : "border-[#DCE9DF] text-[#68776D]"
              }`}
            >
              <div className="grid gap-7 md:grid-cols-3">
                <div>
                  <h3 className={`text-lg font-extrabold ${isDark ? "text-[#F4D84A]" : "text-[#064E3B]"}`}>
                    Isoko Marketplace
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-6">
                    A simple online marketplace designed to make product
                    discovery and shopping easier.
                  </p>
                </div>

                <div>
                  <h3 className={`font-bold ${textColor}`}>
                    Quick Links
                  </h3>

                  <div className="mt-3 flex flex-col items-start gap-2 text-sm">
                    <button
                      onClick={() => handleNavigation("home")}
                      className="transition hover:text-[#167354]"
                    >
                      Home
                    </button>

                    <button
                      onClick={() => handleNavigation("products")}
                      className="transition hover:text-[#167354]"
                    >
                      Products
                    </button>

                    <button
                      onClick={() => handleNavigation("about")}
                      className="transition hover:text-[#167354]"
                    >
                      About Isoko
                    </button>

                    <button
                      onClick={() => handleNavigation("categories")}
                      className="transition hover:text-[#167354]"
                    >
                      Categories
                    </button>

                    <button
                      onClick={() => handleNavigation("contact")}
                      className="transition hover:text-[#167354]"
                    >
                      Contact Us
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className={`font-bold ${textColor}`}>
                    Contact Information
                  </h3>

                  <div className="mt-3 space-y-2 text-sm">
                    <p>NIYOMUBYEYI Nadine</p>
                    <a
                      href="mailto:nadine123@gmail.com"
                      className="block transition hover:text-[#167354]"
                    >
                      nadine123@gmail.com
                    </a>

                    <p>Ruth WARANYIYERETSE</p>
                    <a
                      href="mailto:ruth@example.com"
                      className="block transition hover:text-[#167354]"
                    >
                      ruth@example.com
                    </a>
                  </div>
                </div>
              </div>

              <div
                className={`mt-7 border-t pt-5 text-center text-xs ${
                  isDark
                    ? "border-[#315447]"
                    : "border-[#DCE9DF]"
                }`}
              >
                © {new Date().getFullYear()} Isoko Marketplace. All rights reserved.

                <p className="mt-2">
                  Built with care for a better shopping experience.
                </p>
              </div>
            </footer>
          </main>
        )}
      </div>

      {/* MY ORDERS NOTICE */}
      {showOrderNotice && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-notice-title"
        >
          <div
            className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl sm:p-8 ${
              isDark
                ? "border-[#315447] bg-[#1D382E] text-[#FFFBEA]"
                : "border-[#DCE9DF] bg-white text-[#302B29]"
            }`}
          >
            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl ${
                isDark
                  ? "bg-[#315447] text-[#F4D84A]"
                  : "bg-[#F4D84A]/25 text-[#064E3B]"
              }`}
            >
              <FontAwesomeIcon icon={faCircleInfo} />
            </div>

            <div className="mt-5 text-center">
              <h2
                id="order-notice-title"
                className={`text-xl font-extrabold sm:text-2xl ${
                  isDark
                    ? "text-[#F4D84A]"
                    : "text-[#064E3B]"
                }`}
              >
                Complete Your Purchase First
              </h2>

              <p className={`mt-3 text-sm leading-6 sm:text-base ${mutedText}`}>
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
                className={`flex-1 rounded-xl border px-4 py-3 text-sm font-bold transition ${
                  isDark
                    ? "border-[#315447] bg-[#132820] text-[#FFFBEA] hover:bg-[#315447]"
                    : "border-[#DCE9DF] bg-[#FFFBEA] text-[#064E3B] hover:bg-[#E8F1E9]"
                }`}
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

export default function App() {
  return <IsokoDashboard />;
}
