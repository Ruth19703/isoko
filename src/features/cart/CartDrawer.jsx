
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faTrash,
  faArrowLeft,
  faTruckFast,
  faXmark,
  faInfoCircle,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectCartCount,
  selectCartMessage,
  cartMessageCleared,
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
  const cartMessage = useSelector(selectCartMessage);

  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const [checkoutMessage, setCheckoutMessage] = useState("");

  const handleClose = () => {
    dispatch(cartClosed());
    setCheckoutMessage("");
  };

  // Handle Escape, keyboard focus and restoring focus.
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        dispatch(cartClosed());
        setCheckoutMessage("");
        return;
      }

      if (event.key === "Tab") {
        const panel = panelRef.current;

        if (!panel) return;

        const focusableElements = panel.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );

        const firstElement = focusableElements[0];
        const lastElement =
          focusableElements[focusableElements.length - 1];

        if (!firstElement || !lastElement) {
          event.preventDefault();
          panel.focus();
          return;
        }

        if (
          event.shiftKey &&
          document.activeElement === firstElement
        ) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";

      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, dispatch]);

  if (!isOpen) return null;

  const panelStyle = isDark
    ? "border-[#53675B] bg-[#26372F] text-[#F5F0E6]"
    : "border-[#E9DFCE] bg-[#FFFCF8] text-[#493326]";

  const mutedText = isDark
    ? "text-[#C5D0C7]"
    : "text-[#806F59]";

  const handleCheckout = () => {
    setCheckoutMessage(
      "Checkout is not connected to a payment service yet. Your cart is safely saved."
    );
  };

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Background Overlay */}
      <button
        type="button"
        aria-label="Close shopping cart"
        onClick={handleClose}
        tabIndex={-1}
        className="absolute inset-0 h-full w-full cursor-default bg-black/50 backdrop-blur-[2px]"
      />

      {/* Slide-over Panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        tabIndex={-1}
        className={`absolute inset-y-0 right-0 flex w-full max-w-xl flex-col border-l shadow-2xl ${panelStyle} animate-[slideIn_0.3s_ease-out]`}
      >
        {/* Drawer Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 bg-[#064E3B] px-4 py-5 text-white shadow-md sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D6B98C] text-lg text-[#064E3B]">
              <FontAwesomeIcon icon={faShoppingCart} />
            </div>

            <div className="min-w-0">
              <h2
                id="cart-drawer-title"
                className="text-lg font-extrabold sm:text-xl"
              >
                Shopping Cart
              </h2>

              <p className="mt-1 text-xs text-[#D6B98C] sm:text-sm">
                {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label="Close shopping cart"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B98C]"
          >
            <FontAwesomeIcon icon={faXmark} className="text-lg" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">

          {/* Redux Feedback Message */}
          {cartMessage && (
            <div
              role="status"
              aria-live="polite"
              className={`mb-4 flex items-start gap-3 rounded-xl border p-3 ${
                isDark
                  ? "border-[#53675B] bg-[#1D2D24] text-[#D6B98C]"
                  : "border-[#D6B98C] bg-[#F2EBDD] text-[#064E3B]"
              }`}
            >
              <FontAwesomeIcon
                icon={faInfoCircle}
                className="mt-0.5 shrink-0"
              />

              <p className="min-w-0 flex-1 text-xs font-medium leading-5">
                {cartMessage}
              </p>

              <button
                type="button"
                onClick={() => dispatch(cartMessageCleared())}
                aria-label="Dismiss cart message"
                className="shrink-0 rounded-lg p-1 transition hover:bg-black/10"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
          )}

          {cartItems.length === 0 ? (
            /* Empty Cart */
            <div
              className={`flex min-h-full flex-col items-center justify-center rounded-2xl border px-5 py-12 text-center ${panelStyle}`}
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

              <h3 className="text-2xl font-extrabold text-[#D6B98C]">
                Your Cart is Empty
              </h3>

              <p className={`mt-3 max-w-sm text-sm leading-6 ${mutedText}`}>
                You haven't added any products to your cart yet. Explore
                Isoko and discover products you'd love to have.
              </p>

              <button
                type="button"
                onClick={handleClose}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#176B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B98C]"
              >
                Start Shopping
                <FontAwesomeIcon
                  icon={faArrowLeft}
                  className="rotate-180"
                />
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Cart Items */}
              <section
                className={`rounded-2xl border p-4 shadow-sm sm:p-5 ${panelStyle}`}
              >
                <div
                  className={`mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${
                    isDark ? "border-[#53675B]" : "border-[#E9DFCE]"
                  }`}
                >
                  <div>
                    <h3 className="font-extrabold text-[#D6B98C]">
                      Your Items
                    </h3>

                    <p className={`mt-1 text-xs ${mutedText}`}>
                      Review your selected products.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      dispatch(cartCleared());
                      setCheckoutMessage("");
                    }}
                    className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-bold text-red-500 transition hover:bg-red-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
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
              </section>

              {/* Order Summary */}
              <section
                className={`rounded-2xl border p-4 shadow-sm sm:p-5 ${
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
                    <h3 className="font-extrabold text-[#D6B98C]">
                      Order Summary
                    </h3>

                    <p className={`text-xs ${mutedText}`}>
                      Review your cart total
                    </p>
                  </div>
                </div>

                <CartSummary />

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-5 w-full rounded-xl bg-[#064E3B] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#176B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B98C] focus-visible:ring-offset-2"
                >
                  Proceed to Checkout
                </button>

                {checkoutMessage && (
                  <p
                    role="status"
                    className={`mt-3 rounded-lg p-3 text-xs leading-5 ${
                      isDark
                        ? "bg-[#26372F] text-[#D6B98C]"
                        : "bg-[#FFFCF8] text-[#806F59]"
                    }`}
                  >
                    {checkoutMessage}
                  </p>
                )}

                <div
                  className={`mt-4 rounded-xl border p-3 ${
                    isDark
                      ? "border-[#53675B] bg-[#26372F]"
                      : "border-[#D6B98C]/60 bg-[#FFFCF8]"
                  }`}
                >
                  <p className={`text-xs leading-5 ${mutedText}`}>
                    Your cart is saved while you continue shopping.
                    Payment is not connected yet.
                  </p>
                </div>
              </section>
            </div>
          )}
        </div>

        {/* Bottom Continue Shopping */}
        {cartItems.length > 0 && (
          <div
            className={`shrink-0 border-t p-4 sm:px-6 ${
              isDark
                ? "border-[#53675B] bg-[#26372F]"
                : "border-[#E9DFCE] bg-[#FFFCF8]"
            }`}
          >
            <button
              type="button"
              onClick={handleClose}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B98C] ${
                isDark
                  ? "border-[#53675B] text-[#F5F0E6] hover:bg-[#364A3E]"
                  : "border-[#E9DFCE] text-[#493326] hover:bg-[#F0E9DC]"
              }`}
            >
              <FontAwesomeIcon icon={faArrowLeft} />
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
