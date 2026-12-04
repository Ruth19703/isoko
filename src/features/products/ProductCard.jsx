
import { useDispatch } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartPlus,
  faStar,
  faCheckCircle,
  faExclamationCircle,
} from "@fortawesome/free-solid-svg-icons";

import { itemAdded } from "../cart/cartSlice";

const USD_TO_RWF = 1300;

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const priceInRWF = Math.round(product.price * USD_TO_RWF);

  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    dispatch(
      itemAdded({
        id: product.id,
        title: product.title,
        price: priceInRWF,
        thumbnail: product.thumbnail,
        stock: product.stock,
      })
    );
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#D6B98C]/50 bg-[#E9DFCE] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#D6B98C]/30 p-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-110"
          loading="lazy"
        />

        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
            isOutOfStock
              ? "bg-red-100 text-red-700"
              : "bg-[#064E3B] text-[#E9DFCE]"
          }`}
        >
          {isOutOfStock ? "Out of Stock" : "Available"}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-4">

        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#806F59]">
          {product.category}
        </p>

        <h3 className="line-clamp-1 text-lg font-bold text-[#064E3B]">
          {product.title}
        </h3>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-[#665C4D]">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-2 text-sm">
          <FontAwesomeIcon
            icon={faStar}
            className="text-[#B58A45]"
          />

          <span className="font-semibold text-[#064E3B]">
            {product.rating}
          </span>

          <span className="text-[#806F59]">
            ({product.stock} in stock)
          </span>
        </div>

        {/* Price */}
        <div className="mt-4">
          <p className="text-xs text-[#806F59]">Price</p>

          <p className="text-xl font-extrabold text-[#064E3B]">
            {priceInRWF.toLocaleString("en-RW")} RWF
          </p>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 font-semibold text-[#E9DFCE] transition hover:bg-[#176B45] disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          <FontAwesomeIcon
            icon={isOutOfStock ? faExclamationCircle : faCartPlus}
          />

          {isOutOfStock ? "Unavailable" : "Add to Cart"}
        </button>

      </div>
    </article>
  );
}

export default ProductCard;
