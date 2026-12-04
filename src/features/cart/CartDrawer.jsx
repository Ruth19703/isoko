
import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faShoppingCart,
  faTrash,
  faArrowRight,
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

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Background */}
      <button
        onClick={handleClose}
        aria-label="Close shopping cart"
        className="absolute inset-0 bg-black/50"
      />

      {/* Cart Panel */}
      <aside className="relative flex h-full w-full max-w-xl flex-col bg-[#FFFCF8] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#064E3B] px-5 py-5 text-[#E9DFCE] sm:px-7">
          <div className="flex items-center gap-3">
            <FontAwesomeIcon
              icon={faShoppingCart}
              className="text-2xl text-[#D6B98C]"
            />

            <div>
              <h2 className="text-xl font-bold">Shopping Cart</h2>
              <p className="text-sm text-[#D6B98C]">
                {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            aria-label="Close cart"
            className="rounded-lg p-2 text-xl transition hover:bg-[#176B45]"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#E9DFCE]">
              <FontAwesomeIcon
                icon={faShoppingCart}
                className="text-4xl text-[#064E3B]"
              />
            </div>

            <h3 className="text-xl font-bold text-[#064E3B]">
              Your cart is empty
            </h3>

            <p className="mt-2 max-w-xs text-sm text-[#806F59]">
              Explore our marketplace and add products you would like to buy.
            </p>

            <button
              onClick={handleClose}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3 font-semibold text-white transition hover:bg-[#176B45]"
            >
              Continue Shopping
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-bold text-[#064E3B]">
                  Your Items
                </h3>

                <button
                  onClick={() => dispatch(cartCleared())}
                  className="flex items-center gap-2 text-sm font-semibold text-red-600 transition hover:text-red-800"
                >
                  <FontAwesomeIcon icon={faTrash} />
                  Clear Cart
                </button>
              </div>

              <div className="space-y-3">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </div>

            {/* Cart Summary */}
            <div className="max-h-[45%] shrink-0 overflow-y-auto border-t border-[#E9DFCE] bg-[#F2EBDD] p-4 sm:p-6">
              <CartSummary />
              <button
                onClick={handleClose}
                className="mt-4 w-full rounded-xl border border-[#064E3B] bg-transparent px-5 py-3 font-bold text-[#064E3B] transition hover:bg-[#064E3B] hover:text-white"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
