
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartPlus,
  faCheck,
  faStar,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch } from "react-redux";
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

  const priceInRwf = Math.round(product.price * USD_TO_RWF);
  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;

    dispatch(
      itemAdded({
        id: product.id,
        title: product.title,
        price: priceInRwf,
        thumbnail: product.thumbnail,
        stock: product.stock,
      })
    );
  };

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E9DFCE] bg-[#FFFCF8] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image */}
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-[#F0E9DC] p-3 sm:h-48 lg:h-52">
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
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#B58A45] sm:text-xs">
          {product.category}
        </p>

        <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-5 text-[#064E3B] sm:text-base">
          {product.title}
        </h3>

        <p className="mt-2 line-clamp-2 min-h-9 text-xs leading-5 text-[#806F59] sm:text-sm">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-1 text-xs">
          <FontAwesomeIcon
            icon={faStar}
            className="text-[#B58A45]"
          />

          <span className="font-semibold text-[#493326]">
            {product.rating}
          </span>

          <span className="text-[#A08D76]">
            ({product.stock} in stock)
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 border-t border-[#E9DFCE] pt-3">
          <p className="text-[10px] font-medium text-[#806F59] sm:text-xs">
            Price
          </p>

          <p className="text-base font-extrabold text-[#064E3B] sm:text-lg">
            {formatPrice(priceInRwf)}
          </p>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={`mt-auto flex w-full items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-bold transition sm:text-sm ${
            isOutOfStock
              ? "cursor-not-allowed bg-[#E9DFCE] text-[#806F59]"
              : "bg-[#064E3B] text-white hover:bg-[#176B45] active:scale-[0.98]"
          }`}
        >
          <FontAwesomeIcon
            icon={isOutOfStock ? faCheck : faCartPlus}
          />

          {isOutOfStock ? "Unavailable" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
