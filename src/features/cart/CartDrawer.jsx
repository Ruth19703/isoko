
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
        <div className="flex min-h-[50vh] flex-col items-center justify-center rounded-2xl border border-[#E9DFCE] bg-[#FFFCF8] px-5 py-12 text-center shadow-sm">
          <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#F0E9DC]">
            <FontAwesomeIcon
              icon={faShoppingCart}
              className="text-4xl text-[#064E3B]"
            />
          </div>

          <h2 className="text-2xl font-extrabold text-[#064E3B]">
            Your Cart is Empty
          </h2>

          <p className="mt-3 max-w-md text-sm leading-6 text-[#806F59] sm:text-base">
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
        <>
          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
            {/* Cart Items */}
            <div className="min-w-0 rounded-2xl border border-[#E9DFCE] bg-[#FFFCF8] p-4 shadow-sm sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E9DFCE] pb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-[#064E3B]">
                    Your Items
                  </h2>
                  <p className="mt-1 text-xs text-[#806F59] sm:text-sm">
                    Review and update your selected products.
                  </p>
                </div>

                <button
                  onClick={() => dispatch(cartCleared())}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 sm:text-sm"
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
            <div className="min-w-0 rounded-2xl border border-[#E9DFCE] bg-[#F2EBDD] p-4 shadow-sm sm:p-6 xl:sticky xl:top-24">
              <div className="mb-4 flex items-center gap-3 border-b border-[#D6B98C] pb-4">
                <FontAwesomeIcon
                  icon={faTruckFast}
                  className="text-xl text-[#064E3B]"
                />

                <div>
                  <h2 className="font-extrabold text-[#064E3B]">
                    Order Summary
                  </h2>
                  <p className="text-xs text-[#806F59]">
                    Review your cart total
                  </p>
                </div>
              </div>

              <CartSummary />

              <div className="mt-5 rounded-xl border border-[#D6B98C]/60 bg-[#FFFCF8] p-3">
                <p className="text-xs leading-5 text-[#806F59]">
                  You can add or update products in your cart before proceeding
                  with a purchase. Adding products does not require payment.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default CartDrawer;
