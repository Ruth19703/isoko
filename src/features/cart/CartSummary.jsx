
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  couponSubmitted,
  couponRemoved,
  selectSubtotal,
  selectDiscount,
  selectDeliveryFee,
  selectTotal,
} from "./cartSlice";

function CartSummary() {
  const dispatch = useDispatch();

  const [couponCode, setCouponCode] = useState("");

  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const deliveryFee = useSelector(selectDeliveryFee);
  const total = useSelector(selectTotal);

  const coupon = useSelector((state) => state.cart.coupon);
  const couponError = useSelector(
    (state) => state.cart.couponError
  );

  const formatPrice = (price) =>
    `${price.toLocaleString("en-RW")} RWF`;

  const handleApplyCoupon = (event) => {
    event.preventDefault();

    if (!couponCode.trim()) return;

    dispatch(couponSubmitted(couponCode));
    setCouponCode("");
  };

  const handleRemoveCoupon = () => {
    dispatch(couponRemoved());
  };

  return (
    <section className="rounded-2xl bg-[#F2EBDD] p-5">

      <h3 className="mb-5 text-lg font-extrabold text-[#064E3B]">
        Order Summary
      </h3>

      {/* Coupon Form */}
      <div className="mb-6">

        <label
          htmlFor="coupon"
          className="mb-2 block text-sm font-semibold text-[#064E3B]"
        >
          Have a coupon code?
        </label>

        {coupon ? (
          <div className="flex items-center justify-between rounded-xl border border-[#064E3B]/20 bg-[#E9DFCE] p-3">

            <div>
              <p className="font-bold text-[#064E3B]">
                {coupon}
              </p>
              <p className="text-xs text-[#806F59]">
                Coupon applied successfully
              </p>
            </div>

            <button
              onClick={handleRemoveCoupon}
              className="text-sm font-semibold text-red-600 hover:underline"
            >
              Remove
            </button>

          </div>
        ) : (
          <form
            onSubmit={handleApplyCoupon}
            className="flex gap-2"
          >
            <input
              id="coupon"
              type="text"
              value={couponCode}
              onChange={(event) =>
                setCouponCode(event.target.value)
              }
              placeholder="Enter coupon code"
              className="min-w-0 flex-1 rounded-xl border border-[#D6B98C] bg-white px-3 py-3 text-sm text-[#064E3B] outline-none focus:border-[#064E3B]"
            />

            <button
              type="submit"
              className="rounded-xl bg-[#064E3B] px-4 py-3 text-sm font-bold text-[#E9DFCE] transition hover:bg-[#176B45]"
            >
              Apply
            </button>
          </form>
        )}

        {couponError && (
          <p className="mt-2 text-sm text-red-600">
            {couponError}
          </p>
        )}

      </div>

      {/* Price Breakdown */}
      <div className="space-y-4 border-t border-[#D6B98C] pt-5">

        <div className="flex justify-between gap-3 text-sm">
          <span className="text-[#806F59]">Subtotal</span>
          <span className="font-semibold text-[#064E3B]">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex justify-between gap-3 text-sm">
          <span className="text-[#806F59]">Discount</span>
          <span className="font-semibold text-green-700">
            -{formatPrice(discount)}
          </span>
        </div>

        <div className="flex justify-between gap-3 text-sm">
          <span className="text-[#806F59]">Delivery Fee</span>
          <span className="font-semibold text-[#064E3B]">
            {deliveryFee === 0
              ? "FREE"
              : formatPrice(deliveryFee)}
          </span>
        </div>

      </div>

      {/* Final Total */}
      <div className="mt-5 flex items-center justify-between border-t border-[#D6B98C] pt-5">
        <span className="text-base font-bold text-[#064E3B]">
          Total
        </span>

        <span className="text-xl font-extrabold text-[#064E3B]">
          {formatPrice(total)}
        </span>
      </div>

      <p className="mt-3 text-xs text-[#806F59]">
        All prices are displayed in Rwandan Francs (RWF).
      </p>

    </section>
  );
}

export default CartSummary;
