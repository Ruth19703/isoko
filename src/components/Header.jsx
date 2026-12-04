
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStore,
  faMagnifyingGlass,
  faBell,
  faCartShopping,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch, useSelector } from "react-redux";
import { selectCartCount } from "../features/cart/cartSlice";
import { cartOpened } from "../features/ui/uiSlice";

function Header({ searchValue, onSearchChange }) {
  const dispatch = useDispatch();

  const cartCount = useSelector(selectCartCount);
  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  return (
    <header
      className={`sticky top-0 z-30 w-full border-b shadow-md transition-colors duration-300 ${
        isDark
          ? "border-[#53675B] bg-[#14251D] text-[#F5F0E6]"
          : "border-white/10 bg-[#064E3B] text-[#FFFCF8]"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1800px] items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-4 lg:px-7">
        {/* Store Logo */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D6B98C] text-[#064E3B] sm:h-11 sm:w-11">
            <FontAwesomeIcon icon={faStore} className="text-lg sm:text-xl" />
          </div>

          <div>
            <span className="text-lg font-extrabold tracking-wider sm:text-2xl">
              ISOKO
            </span>

            <p className="hidden text-[10px] tracking-wide text-[#D6B98C] sm:block">
              RWANDA'S ONLINE MARKET
            </p>
          </div>
        </div>

        {/* Desktop Search */}
        <div className="hidden max-w-2xl flex-1 px-4 md:block">
          <div
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition focus-within:ring-2 ${
              isDark
                ? "border-[#53675B] bg-[#26372F] text-[#F5F0E6] focus-within:border-[#D6B98C] focus-within:ring-[#D6B98C]/20"
                : "border-[#D6B98C]/30 bg-[#F5F0E6] text-[#493326] focus-within:border-[#D6B98C] focus-within:ring-[#D6B98C]/30"
            }`}
          >
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="text-[#B58A45]"
            />

            <input
              type="text"
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[#A18E77]"
            />
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <button
            aria-label="Notifications"
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg transition sm:h-11 sm:w-11 sm:text-xl ${
              isDark ? "hover:bg-white/10" : "hover:bg-white/10"
            }`}
          >
            <FontAwesomeIcon icon={faBell} />
          </button>

          <button
            onClick={() => dispatch(cartOpened())}
            aria-label={`Open cart, ${cartCount} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-lg transition hover:bg-white/10 sm:h-11 sm:w-11 sm:text-xl"
          >
            <FontAwesomeIcon icon={faCartShopping} />

            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#064E3B] bg-[#D6B98C] px-1 text-[10px] font-extrabold text-[#064E3B]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
