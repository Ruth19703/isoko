
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTag,
  faCheckCircle,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch, useSelector } from "react-redux";
import {
  selectSubtotal,
  selectDiscount,
  selectDeliveryFee,
  selectTotal,
  couponSubmitted,
  couponRemoved,
} from "./cartSlice";

function formatPrice(price) {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(price);
}

function CartSummary() {
  const dispatch = useDispatch();

  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const deliveryFee = useSelector(selectDeliveryFee);
  const total = useSelector(selectTotal);
  const coupon = useSelector((state) => state.cart.coupon);

  const [couponCode, setCouponCode] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  const mutedText = isDark ? "text-[#C5D0C7]" : "text-[#806F59]";
  const mainText = isDark ? "text-[#F5F0E6]" : "text-[#493326]";
  const valueText = isDark ? "text-[#D6B98C]" : "text-[#064E3B]";

  const handleApplyCoupon = (event) => {
    event.preventDefault();

    if (!couponCode.trim()) {
      setCouponMessage("Please enter a coupon code.");
      return;
    }

    const result = dispatch(couponSubmitted(couponCode.trim()));

    if (result.payload?.success) {
      setCouponMessage("Coupon applied successfully!");
      setCouponCode("");
    } else {
      setCouponMessage("Invalid coupon code. Please try again.");
    }
  };

  const handleRemoveCoupon = () => {
    dispatch(couponRemoved());
    setCouponMessage("");
  };

  return (
    <div className="space-y-4">
      <h3 className={`text-lg font-bold ${valueText}`}>
        Order Summary
      </h3>

      {/* Coupon */}
      <div
        className={`rounded-xl border p-3 ${
          isDark
            ? "border-[#53675B] bg-[#26372F]"
            : "border-[#D6B98C] bg-[#FFFCF8]"
        }`}
      >
        {coupon ? (
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <FontAwesomeIcon
                icon={faCheckCircle}
                className="text-green-500"
              />

              <div className="min-w-0">
                <p className={`text-sm font-bold ${valueText}`}>
                  {coupon.code}
                </p>

                <p className="text-xs text-green-500">
                  {coupon.discount}% discount applied
                </p>
              </div>
            </div>

            <button
              onClick={handleRemoveCoupon}
              aria-label="Remove coupon"
              className="rounded-lg p-2 text-red-500 transition hover:bg-red-500/10"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyCoupon}>
            <label className={`mb-2 flex items-center gap-2 text-sm font-semibold ${valueText}`}>
              <FontAwesomeIcon icon={faTag} />
              Have a coupon code?
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(event) => setCouponCode(event.target.value)}
                placeholder="Enter coupon code"
                className={`min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm outline-none transition focus:border-[#D6B98C] ${
                  isDark
                    ? "border-[#53675B] bg-[#1D2D24] text-[#F5F0E6] placeholder:text-[#9BA99E]"
                    : "border-[#D6B98C] bg-white text-[#26352C] placeholder:text-[#806F59]"
                }`}
              />

              <button
                type="submit"
                className="rounded-lg bg-[#064E3B] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#176B45]"
              >
                Apply
              </button>
            </div>
          </form>
        )}

        {couponMessage && (
          <p className={`mt-2 text-xs ${mutedText}`}>
            {couponMessage}
          </p>
        )}

        {!coupon && (
          <p className={`mt-2 text-xs ${mutedText}`}>
            Try MURAKOZE10 or ISOKO20.
          </p>
        )}
      </div>

      {/* Price Breakdown */}
      <div
        className={`space-y-3 rounded-xl p-4 ${
          isDark ? "bg-[#26372F]" : "bg-[#FFFCF8]"
        }`}
      >
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className={mainText}>Subtotal</span>
          <span className={`font-semibold ${valueText}`}>
            {formatPrice(subtotal)}
          </span>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-green-500">Discount</span>
            <span className="font-semibold text-green-500">
              -{formatPrice(discount)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className={mainText}>Delivery Fee</span>
          <span className={`font-semibold ${valueText}`}>
            {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
          </span>
        </div>

        <div
          className={`border-t border-dashed pt-3 ${
            isDark ? "border-[#53675B]" : "border-[#D6B98C]"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <span className={`font-bold ${valueText}`}>
              Total
            </span>

            <span className="text-xl font-extrabold text-[#D6B98C]">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      <p className={`text-center text-xs ${mutedText}`}>
        You can continue shopping and update your cart anytime.
        No payment is required to add products.
      </p>
    </div>
  );
}

export default CartSummary;
