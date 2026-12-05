
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTag,
  faCheckCircle,
  faXmark,
  faTicket,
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

const COUPON_RATES = {
  MURAKOZE10: 10,
  ISOKO20: 20,
};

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
  const couponError = useSelector((state) => state.cart.couponError);

  const [couponCode, setCouponCode] = useState("");

  const couponPercentage = coupon
    ? COUPON_RATES[coupon] || 0
    : 0;

  const mutedText = isDark
    ? "text-[#C5D0C7]"
    : "text-[#806F59]";

  const mainText = isDark
    ? "text-[#F5F0E6]"
    : "text-[#493326]";

  const valueText = isDark
    ? "text-[#D6B98C]"
    : "text-[#064E3B]";

  const cardStyle = isDark
    ? "border-[#53675B] bg-[#26372F]"
    : "border-[#E9DFCE] bg-[#FFFCF8]";

  const handleApplyCoupon = (event) => {
    event.preventDefault();

    if (!couponCode.trim()) return;

    const code = couponCode.trim().toUpperCase();

    dispatch(couponSubmitted(code));

    if (COUPON_RATES[code]) {
      setCouponCode("");
    }
  };

  const handleRemoveCoupon = () => {
    dispatch(couponRemoved());
    setCouponCode("");
  };

  return (
    <div className="space-y-4">

      {/* Summary heading */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064E3B] text-[#D6B98C]">
          <FontAwesomeIcon icon={faTicket} />
        </div>

        <div>
          <h3 className={`text-lg font-extrabold ${valueText}`}>
            Order Summary
          </h3>

          <p className={`text-xs ${mutedText}`}>
            Your shopping breakdown
          </p>
        </div>
      </div>

      {/* Coupon section */}
      <div className={`rounded-xl border p-3 sm:p-4 ${cardStyle}`}>

        <label
          htmlFor="coupon-code"
          className={`mb-3 flex items-center gap-2 text-sm font-bold ${valueText}`}
        >
          <FontAwesomeIcon icon={faTag} />
          Discount Coupon
        </label>

        {coupon ? (
          <div className="rounded-lg border border-[#D6B98C]/50 bg-[#D6B98C]/10 p-3">
            <div className="flex items-center justify-between gap-3">

              <div className="flex min-w-0 items-center gap-2">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className="shrink-0 text-[#176B45]"
                />

                <div className="min-w-0">
                  <p className={`text-sm font-extrabold ${valueText}`}>
                    {coupon}
                  </p>

                  <p className="text-xs font-medium text-[#176B45]">
                    {couponPercentage}% discount applied
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRemoveCoupon}
                aria-label="Remove coupon"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleApplyCoupon}>
            <div className="flex flex-col gap-2 min-[420px]:flex-row">

              <input
                id="coupon-code"
                type="text"
                value={couponCode}
                onChange={(event) => setCouponCode(event.target.value)}
                placeholder="Enter coupon code"
                autoComplete="off"
                className={`min-w-0 flex-1 rounded-lg border px-3 py-3 text-sm outline-none transition focus:border-[#D6B98C] focus:ring-2 focus:ring-[#D6B98C]/30 ${
                  isDark
                    ? "border-[#53675B] bg-[#1D2D24] text-[#F5F0E6] placeholder:text-[#9BA99E]"
                    : "border-[#D6B98C] bg-white text-[#493326] placeholder:text-[#806F59]"
                }`}
              />

              <button
                type="submit"
                disabled={!couponCode.trim()}
                className="rounded-lg bg-[#064E3B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176B45] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B98C]"
              >
                Apply
              </button>
            </div>
          </form>
        )}

        {/* Redux coupon error */}
        {couponError && (
          <p
            role="alert"
            className="mt-3 text-xs font-semibold text-red-500"
          >
            {couponError}
          </p>
        )}

        {!coupon && (
          <p className={`mt-3 text-xs leading-5 ${mutedText}`}>
            Try these codes: <strong>MURAKOZE10</strong> for 10% off
            or <strong> ISOKO20</strong> for 20% off.
          </p>
        )}
      </div>

      {/* Price breakdown */}
      <div className={`space-y-4 rounded-xl p-4 ${cardStyle}`}>

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className={mutedText}>Subtotal</span>

          <span className={`font-semibold ${mainText}`}>
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className={mutedText}>Discount</span>

          <span className="font-semibold text-[#176B45]">
            {discount > 0
              ? `-${formatPrice(discount)}`
              : formatPrice(0)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className={mutedText}>Delivery Fee</span>

          <span className={`font-semibold ${mainText}`}>
            {deliveryFee === 0
              ? "Free"
              : formatPrice(deliveryFee)}
          </span>
        </div>

        {deliveryFee > 0 && (
          <p className={`text-xs leading-5 ${mutedText}`}>
            Free delivery on orders of 65,000 RWF or more.
          </p>
        )}

        <div
          className={`border-t border-dashed pt-4 ${
            isDark ? "border-[#53675B]" : "border-[#D6B98C]"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <span className={`font-extrabold ${valueText}`}>
              Total
            </span>

            <span className="text-xl font-extrabold text-[#064E3B] dark:text-[#D6B98C]">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Information */}
      <div
        className={`rounded-xl p-3 text-center ${
          isDark ? "bg-[#1D2D24]" : "bg-[#F0E9DC]"
        }`}
      >
        <p className={`text-xs leading-5 ${mutedText}`}>
          Your cart is saved automatically. You can continue shopping
          and update your order whenever you like.
        </p>
      </div>
    </div>
  );
}

export default CartSummary;
