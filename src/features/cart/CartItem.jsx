
import { useDispatch } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faMinus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

import {
  quantityChanged,
  itemRemoved,
} from "./cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  const formatPrice = (price) =>
    `${price.toLocaleString("en-RW")} RWF`;

  const increaseQuantity = () => {
    if (item.qty < item.stock) {
      dispatch(
        quantityChanged({
          id: item.id,
          qty: item.qty + 1,
        })
      );
    }
  };

  const decreaseQuantity = () => {
    dispatch(
      quantityChanged({
        id: item.id,
        qty: item.qty - 1,
      })
    );
  };

  const removeItem = () => {
    dispatch(itemRemoved(item.id));
  };

  return (
    <div className="flex gap-4 border-b border-[#D6B98C]/60 py-5">

      {/* Product Image */}
      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-[#E9DFCE] p-2">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Information */}
      <div className="min-w-0 flex-1">

        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 font-bold text-[#064E3B]">
            {item.title}
          </h3>

          <button
            onClick={removeItem}
            aria-label={`Remove ${item.title}`}
            className="shrink-0 rounded-lg p-2 text-red-600 transition hover:bg-red-100"
          >
            <FontAwesomeIcon icon={faTrash} />
          </button>
        </div>

        <p className="mt-1 text-sm text-[#806F59]">
          {formatPrice(item.price)} each
        </p>

        {/* Quantity Controls */}
        <div className="mt-3 flex items-center justify-between gap-2">

          <div className="flex items-center gap-3 rounded-lg border border-[#D6B98C] bg-[#F2EBDD] p-1">

            <button
              onClick={decreaseQuantity}
              aria-label="Decrease quantity"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[#064E3B] transition hover:bg-[#D6B98C]"
            >
              <FontAwesomeIcon icon={faMinus} size="xs" />
            </button>

            <span className="min-w-5 text-center font-bold text-[#064E3B]">
              {item.qty}
            </span>

            <button
              onClick={increaseQuantity}
              disabled={item.qty >= item.stock}
              aria-label="Increase quantity"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[#064E3B] transition hover:bg-[#D6B98C] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <FontAwesomeIcon icon={faPlus} size="xs" />
            </button>

          </div>

          <p className="text-sm font-extrabold text-[#064E3B]">
            {formatPrice(item.price * item.qty)}
          </p>

        </div>

        <p className="mt-2 text-xs text-[#806F59]">
          {item.stock - item.qty} available
        </p>

      </div>
    </div>
  );
}

export default CartItem;
