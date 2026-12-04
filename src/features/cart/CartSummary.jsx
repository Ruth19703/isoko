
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

  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const deliveryFee = useSelector(selectDeliveryFee);
  const total = useSelector(selectTotal);
  const coupon = useSelector((state) => state.cart.coupon);

  const [couponCode, setCouponCode] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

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
      <h3 className="text-lg font-bold text-[#064E3B]">
        Order Summary
      </h3>

      {/* Coupon */}
      <div className="rounded-xl border border-[#D6B98C] bg-[#FFFCF8] p-3">
        {coupon ? (
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <FontAwesomeIcon
                icon={faCheckCircle}
                className="text-green-700"
              />

              <div className="min-w-0">
                <p className="text-sm font-bold text-[#064E3B]">
                  {coupon.code}
                </p>
                <p className="text-xs text-green-700">
                  {coupon.discount}% discount applied
                </p>
              </div>
            </div>

            <button
              onClick={handleRemoveCoupon}
              aria-label="Remove coupon"
              className="rounded-lg p-2 text-red-600 hover:bg-red-50"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyCoupon}>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#064E3B]">
              <FontAwesomeIcon icon={faTag} />
              Have a coupon code?
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(event) => setCouponCode(event.target.value)}
                placeholder="Enter coupon code"
                className="min-w-0 flex-1 rounded-lg border border-[#D6B98C] bg-white px-3 py-2 text-sm text-[#26352C] outline-none focus:border-[#064E3B]"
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
          <p className="mt-2 text-xs text-[#493326]">
            {couponMessage}
          </p>
        )}

        {!coupon && (
          <p className="mt-2 text-xs text-[#806F59]">
            Try MURAKOZE10 or ISOKO20.
          </p>
        )}
      </div>

      {/* Price Breakdown */}
      <div className="space-y-3 rounded-xl bg-[#FFFCF8] p-4">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-[#493326]">Subtotal</span>
          <span className="font-semibold text-[#064E3B]">
            {formatPrice(subtotal)}
          </span>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-green-700">Discount</span>
            <span className="font-semibold text-green-700">
              -{formatPrice(discount)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-[#493326]">Delivery Fee</span>
          <span className="font-semibold text-[#064E3B]">
            {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
          </span>
        </div>

        <div className="border-t border-dashed border-[#D6B98C] pt-3">
          <div className="flex items-center justify-between gap-3">
            <span className="font-bold text-[#064E3B]">
              Total
            </span>

            <span className="text-xl font-extrabold text-[#064E3B]">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-[#806F59]">
        You can continue shopping and update your cart anytime.
        No payment is required to add products.
      </p>
    </div>
  );
}

export default CartSummary;
