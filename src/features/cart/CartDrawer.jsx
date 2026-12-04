
import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faTrash,
  faArrowLeft,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectCartCount,
  cartCleared,
} from "./cartSlice";
import { cartClosed } from "../ui/uiSlice";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

function CartDrawer() {
  const dispatch = useDispatch();

  const isOpen = useSelector((state) => state.ui.cartOpen);
  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  const cartItems = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        dispatch(cartClosed());
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [dispatch]);

  if (!isOpen) return null;

  const handleClose = () => {
    dispatch(cartClosed());
  };

  const panelStyle = isDark
    ? "border-[#53675B] bg-[#26372F] text-[#F5F0E6]"
    : "border-[#E9DFCE] bg-[#FFFCF8] text-[#493326]";

  const mutedText = isDark ? "text-[#C5D0C7]" : "text-[#806F59]";

  return (
    <section className="min-h-[65vh] w-full min-w-0 pb-10">
      {/* Cart Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#064E3B] p-5 text-white shadow-md sm:p-7">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D6B98C] text-xl text-[#064E3B] sm:h-14 sm:w-14">
            <FontAwesomeIcon icon={faShoppingCart} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold sm:text-2xl">
              Shopping Cart
            </h1>

            <p className="mt-1 text-sm text-[#D6B98C]">
              {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
            </p>
          </div>
        </div>

        <button
          onClick={handleClose}
          className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold transition hover:bg-white/10"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Continue Shopping
        </button>
      </div>

      {cartItems.length === 0 ? (
        /* Empty Cart */
        <div
          className={`flex min-h-[50vh] flex-col items-center justify-center rounded-2xl border px-5 py-12 text-center shadow-sm ${panelStyle}`}
        >
          <div
            className={`mb-5 flex h-24 w-24 items-center justify-center rounded-full ${
              isDark ? "bg-[#364A3E]" : "bg-[#F0E9DC]"
            }`}
          >
            <FontAwesomeIcon
              icon={faShoppingCart}
              className="text-4xl text-[#D6B98C]"
            />
          </div>

          <h2 className="text-2xl font-extrabold text-[#D6B98C]">
            Your Cart is Empty
          </h2>

          <p className={`mt-3 max-w-md text-sm leading-6 sm:text-base ${mutedText}`}>
            You haven't added any products to your cart yet. Explore our
            marketplace and discover products you'd love to have.
          </p>

          <button
            onClick={handleClose}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#176B45]"
          >
            Start Shopping
            <FontAwesomeIcon icon={faArrowLeft} className="rotate-180" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          {/* Cart Items */}
          <div
            className={`min-w-0 rounded-2xl border p-4 shadow-sm sm:p-6 ${panelStyle}`}
          >
            <div
              className={`mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${
                isDark ? "border-[#53675B]" : "border-[#E9DFCE]"
              }`}
            >
              <div>
                <h2 className="text-lg font-extrabold text-[#D6B98C]">
                  Your Items
                </h2>

                <p className={`mt-1 text-xs sm:text-sm ${mutedText}`}>
                  Review and update your selected products.
                </p>
              </div>

              <button
                onClick={() => dispatch(cartCleared())}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-red-500 transition hover:bg-red-500/10 sm:text-sm"
              >
                <FontAwesomeIcon icon={faTrash} />
                Clear Cart
              </button>
            </div>

            <div className="space-y-4">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div
            className={`min-w-0 rounded-2xl border p-4 shadow-sm sm:p-6 xl:sticky xl:top-24 ${
              isDark
                ? "border-[#53675B] bg-[#1D2D24]"
                : "border-[#E9DFCE] bg-[#F2EBDD]"
            }`}
          >
            <div
              className={`mb-4 flex items-center gap-3 border-b pb-4 ${
                isDark ? "border-[#53675B]" : "border-[#D6B98C]"
              }`}
            >
              <FontAwesomeIcon
                icon={faTruckFast}
                className="text-xl text-[#D6B98C]"
              />

              <div>
                <h2 className="font-extrabold text-[#D6B98C]">
                  Order Summary
                </h2>

                <p className={`text-xs ${mutedText}`}>
                  Review your cart total
                </p>
              </div>
            </div>

            <CartSummary />

            <div
              className={`mt-5 rounded-xl border p-3 ${
                isDark
                  ? "border-[#53675B] bg-[#26372F]"
                  : "border-[#D6B98C]/60 bg-[#FFFCF8]"
              }`}
            >
              <p className={`text-xs leading-5 ${mutedText}`}>
                You can add or update products in your cart before proceeding
                with a purchase. Adding products does not require payment.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default CartDrawer;
