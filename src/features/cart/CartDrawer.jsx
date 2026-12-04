
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faCartShopping,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

import { cartClosed } from "../ui/uiSlice";
import { selectCartItems, cartCleared } from "./cartSlice";

import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

function CartDrawer() {
  const dispatch = useDispatch();

  const isOpen = useSelector((state) => state.ui.cartOpen);
  const items = useSelector(selectCartItems);

  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);

  const closeDrawer = () => {
    dispatch(cartClosed());
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeDrawer();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen]);

  const handleCheckout = () => {
    alert("Thank you for shopping with Isoko! Checkout is a demo feature.");
  };

  const handleClearCart = () => {
    dispatch(cartCleared());
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">

      {/* Background Overlay */}
      <button
        onClick={closeDrawer}
        aria-label="Close shopping cart"
        className="absolute inset-0 h-full w-full bg-black/50"
      />

      {/* Cart Drawer */}
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#FFFCF8] shadow-2xl"
      >

        {/* Drawer Header */}
        <div className="flex items-center justify-between bg-[#064E3B] px-5 py-5 text-[#E9DFCE]">

          <div className="flex items-center gap-3">
            <FontAwesomeIcon
              icon={faCartShopping}
              className="text-xl text-[#D6B98C]"
            />

            <div>
              <h2
                id="cart-title"
                className="text-xl font-extrabold"
              >
                Your Shopping Cart
              </h2>

              <p className="mt-1 text-xs text-[#D6B98C]">
                {items.reduce((total, item) => total + item.qty, 0)} items
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            onClick={closeDrawer}
            aria-label="Close cart"
            className="rounded-lg p-2 text-xl transition hover:bg-[#176B45]"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>

        </div>

        {items.length === 0 ? (

          /* Empty Cart */
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">

            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#E9DFCE] text-3xl text-[#064E3B]">
              <FontAwesomeIcon icon={faCartShopping} />
            </div>

            <h3 className="text-xl font-extrabold text-[#064E3B]">
              Your cart is empty
            </h3>

            <p className="mt-2 text-sm text-[#806F59]">
              Explore our marketplace and add products to your cart.
            </p>

            <button
              onClick={closeDrawer}
              className="mt-6 flex items-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3 font-bold text-[#E9DFCE] transition hover:bg-[#176B45]"
            >
              Continue Shopping
              <FontAwesomeIcon icon={faArrowRight} />
            </button>

          </div>

        ) : (

          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-5">

              <div className="flex items-center justify-between py-4">
                <h3 className="font-bold text-[#064E3B]">
                  Cart Items
                </h3>

                <button
                  onClick={handleClearCart}
                  className="text-sm font-semibold text-red-600 hover:underline"
                >
                  Clear Cart
                </button>
              </div>

              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}

            </div>

            {/* Order Summary and Checkout */}
            <div className="space-y-4 border-t border-[#D6B98C] p-5">

              <CartSummary />

              <button
                onClick={handleCheckout}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#064E3B] px-5 py-4 font-bold text-[#E9DFCE] transition hover:bg-[#176B45]"
              >
                Proceed to Checkout
                <FontAwesomeIcon icon={faArrowRight} />
              </button>

            </div>
          </>

        )}

      </aside>
    </div>
  );
}

export default CartDrawer;
