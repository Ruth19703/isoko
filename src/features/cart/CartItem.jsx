
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMinus,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch } from "react-redux";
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
    <div className="grid grid-cols-[80px_minmax(0,1fr)] gap-3 rounded-xl border border-[#E9DFCE] bg-[#FFFCF8] p-3 shadow-sm sm:grid-cols-[100px_minmax(0,1fr)] sm:gap-4 sm:p-4">
      {/* Product Image */}
      <div className="flex h-24 w-20 items-center justify-center overflow-hidden rounded-lg bg-[#E9DFCE] sm:h-28 sm:w-24">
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
            <h4 className="line-clamp-2 text-sm font-bold text-[#064E3B] sm:text-base">
              {item.title}
            </h4>

            <p className="mt-1 text-sm font-semibold text-[#493326]">
              {formatPrice(item.price)}
            </p>
          </div>

          <button
            onClick={() => dispatch(itemRemoved(item.id))}
            aria-label={`Remove ${item.title} from cart`}
            className="shrink-0 rounded-lg p-2 text-red-600 transition hover:bg-red-50"
          >
            <FontAwesomeIcon icon={faTrash} />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          {/* Quantity Controls */}
          <div className="flex items-center gap-3 rounded-lg border border-[#D6B98C] px-2 py-1">
            <button
              onClick={() => handleQuantityChange(item.qty - 1)}
              disabled={item.qty <= 1}
              aria-label="Decrease quantity"
              className="p-1 text-[#064E3B] transition hover:text-[#B58A45] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <FontAwesomeIcon icon={faMinus} />
            </button>

            <span className="min-w-5 text-center text-sm font-bold text-[#064E3B]">
              {item.qty}
            </span>

            <button
              onClick={() => handleQuantityChange(item.qty + 1)}
              disabled={item.qty >= item.stock}
              aria-label="Increase quantity"
              className="p-1 text-[#064E3B] transition hover:text-[#B58A45] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <FontAwesomeIcon icon={faPlus} />
            </button>
          </div>

          <div className="text-right">
            <p className="text-xs text-[#806F59]">Item total</p>
            <p className="text-sm font-bold text-[#064E3B]">
              {formatPrice(item.price * item.qty)}
            </p>
          </div>
        </div>

        <p className="mt-2 text-xs text-[#806F59]">
          {item.stock} available in stock
        </p>
      </div>
    </div>
  );
}

export default CartItem;
