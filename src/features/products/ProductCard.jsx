
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartPlus,
  faCheck,
  faStar,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch, useSelector } from "react-redux";
import { itemAdded } from "../cart/cartSlice";

const USD_TO_RWF = 1300;

function formatPrice(price) {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(price);
}

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const theme = useSelector((state) => state.ui.theme);

  const cartItem = useSelector((state) =>
    state.cart.items.find((item) => item.id === product.id)
  );

  const isDark = theme === "dark";

  const priceInRwf = Math.round(product.price * USD_TO_RWF);
  const stock = product.stock ?? 0;
  const quantityInCart = cartItem?.qty ?? 0;

  const isOutOfStock = stock <= 0;
  const isStockLimitReached = quantityInCart >= stock;

  const isUnavailable = isOutOfStock || isStockLimitReached;

  const handleAddToCart = () => {
    if (isUnavailable) return;

    dispatch(
      itemAdded({
        id: product.id,
        title: product.title,
        price: priceInRwf,
        thumbnail: product.thumbnail,
        stock,
      })
    );
  };

  return (
    <article
      className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
        isDark
          ? "border-[#53675B] bg-[#26372F] text-[#F5F0E6]"
          : "border-[#E9DFCE] bg-[#FFFCF8] text-[#493326]"
      }`}
    >
      {/* Product Image */}
      <div
        className={`relative flex h-44 items-center justify-center overflow-hidden p-3 sm:h-48 lg:h-52 ${
          isDark ? "bg-[#1D2D24]" : "bg-[#F0E9DC]"
        }`}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />

        {product.discountPercentage > 0 && (
          <span className="absolute left-3 top-3 rounded-lg bg-[#064E3B] px-2 py-1 text-[10px] font-bold text-white sm:text-xs">
            {Math.round(product.discountPercentage)}% OFF
          </span>
        )}

        {isOutOfStock && (
          <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-sm font-bold text-white">
            Out of Stock
          </span>
        )}

        {!isOutOfStock && isStockLimitReached && (
          <span className="absolute left-3 top-3 rounded-lg bg-[#B58A45] px-2 py-1 text-[10px] font-bold text-white sm:text-xs">
            Stock Limit Reached
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#D6B98C] sm:text-xs">
          {product.category}
        </p>

        <h3
          className={`line-clamp-2 min-h-10 text-sm font-bold leading-5 sm:text-base ${
            isDark ? "text-[#F5F0E6]" : "text-[#064E3B]"
          }`}
        >
          {product.title}
        </h3>

        <p
          className={`mt-2 line-clamp-2 min-h-9 text-xs leading-5 sm:text-sm ${
            isDark ? "text-[#C5D0C7]" : "text-[#806F59]"
          }`}
        >
          {product.description}
        </p>

        {/* Rating and Stock */}
        <div className="mt-3 flex items-center gap-1 text-xs">
          <FontAwesomeIcon icon={faStar} className="text-[#D6B98C]" />

          <span
            className={`font-semibold ${
              isDark ? "text-[#F5F0E6]" : "text-[#493326]"
            }`}
          >
            {product.rating}
          </span>

          <span
            className={
              isDark ? "text-[#9BA99E]" : "text-[#A08D76]"
            }
          >
            ({stock} in stock)
          </span>
        </div>

        {quantityInCart > 0 && (
          <p
            className={`mt-2 text-xs font-semibold ${
              isDark ? "text-[#D6B98C]" : "text-[#176B45]"
            }`}
          >
            {quantityInCart} already in your cart
          </p>
        )}

        {/* Price */}
        <div
          className={`mt-3 border-t pt-3 ${
            isDark ? "border-[#53675B]" : "border-[#E9DFCE]"
          }`}
        >
          <p
            className={`text-[10px] font-medium sm:text-xs ${
              isDark ? "text-[#C5D0C7]" : "text-[#806F59]"
            }`}
          >
            Price
          </p>

          <p
            className={`text-base font-extrabold sm:text-lg ${
              isDark ? "text-[#D6B98C]" : "text-[#064E3B]"
            }`}
          >
            {formatPrice(priceInRwf)}
          </p>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isUnavailable}
          className={`mt-auto flex w-full items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-bold transition sm:text-sm ${
            isUnavailable
              ? isDark
                ? "cursor-not-allowed bg-[#364A3E] text-[#9BA99E]"
                : "cursor-not-allowed bg-[#E9DFCE] text-[#806F59]"
              : "bg-[#064E3B] text-white hover:bg-[#176B45] active:scale-[0.98]"
          }`}
        >
          <FontAwesomeIcon
            icon={isUnavailable ? faCheck : faCartPlus}
          />

          {isOutOfStock
            ? "Unavailable"
            : isStockLimitReached
              ? "Stock Limit Reached"
              : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
