
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMinus,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch, useSelector } from "react-redux";
import {
  quantityChanged,
  itemRemoved,
} from "./cartSlice";

function formatPrice(price) {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(price);
}

function CartItem({ item }) {
  const dispatch = useDispatch();

  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;

    dispatch(
      quantityChanged({
        id: item.id,
        qty: Math.min(newQuantity, item.stock),
      })
    );
  };

  return (
    <div
      className={`grid grid-cols-[80px_minmax(0,1fr)] gap-3 rounded-xl border p-3 shadow-sm transition-colors duration-300 sm:grid-cols-[100px_minmax(0,1fr)] sm:gap-4 sm:p-4 ${
        isDark
          ? "border-[#53675B] bg-[#1D2D24] text-[#F5F0E6]"
          : "border-[#E9DFCE] bg-[#FFFCF8] text-[#493326]"
      }`}
    >
      {/* Product Image */}
      <div
        className={`flex h-24 w-20 items-center justify-center overflow-hidden rounded-lg sm:h-28 sm:w-24 ${
          isDark ? "bg-[#364A3E]" : "bg-[#E9DFCE]"
        }`}
      >
        <img
          src={item.thumbnail}
          alt={item.title}
          className="h-full w-full object-contain p-2"
        />
      </div>

      {/* Product Details */}
      <div className="flex min-w-0 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="line-clamp-2 text-sm font-bold text-[#D6B98C] sm:text-base">
              {item.title}
            </h4>

            <p
              className={`mt-1 text-sm font-semibold ${
                isDark ? "text-[#E9DFCE]" : "text-[#493326]"
              }`}
            >
              {formatPrice(item.price)}
            </p>
          </div>

          <button
            onClick={() => dispatch(itemRemoved(item.id))}
            aria-label={`Remove ${item.title} from cart`}
            className="shrink-0 rounded-lg p-2 text-red-500 transition hover:bg-red-500/10"
          >
            <FontAwesomeIcon icon={faTrash} />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          {/* Quantity Controls */}
          <div
            className={`flex items-center gap-3 rounded-lg border px-2 py-1 ${
              isDark
                ? "border-[#53675B] bg-[#26372F]"
                : "border-[#D6B98C] bg-[#FFFCF8]"
            }`}
          >
            <button
              onClick={() => handleQuantityChange(item.qty - 1)}
              disabled={item.qty <= 1}
              aria-label="Decrease quantity"
              className="p-1 text-[#D6B98C] transition hover:text-[#B58A45] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <FontAwesomeIcon icon={faMinus} />
            </button>

            <span
              className={`min-w-5 text-center text-sm font-bold ${
                isDark ? "text-[#F5F0E6]" : "text-[#064E3B]"
              }`}
            >
              {item.qty}
            </span>

            <button
              onClick={() => handleQuantityChange(item.qty + 1)}
              disabled={item.qty >= item.stock}
              aria-label="Increase quantity"
              className="p-1 text-[#D6B98C] transition hover:text-[#B58A45] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <FontAwesomeIcon icon={faPlus} />
            </button>
          </div>

          {/* Item Total */}
          <div className="text-right">
            <p
              className={`text-xs ${
                isDark ? "text-[#C5D0C7]" : "text-[#806F59]"
              }`}
            >
              Item total
            </p>

            <p className="text-sm font-bold text-[#D6B98C]">
              {formatPrice(item.price * item.qty)}
            </p>
          </div>
        </div>

        <p
          className={`mt-2 text-xs ${
            isDark ? "text-[#C5D0C7]" : "text-[#806F59]"
          }`}
        >
          {item.stock} available in stock
        </p>
      </div>
    </div>
  );
}

export default CartItem;
