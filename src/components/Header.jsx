
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStore,
  faMagnifyingGlass,
  faBell,
  faCartShopping,
  faMoon,
  faSun,
  faBars,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch, useSelector } from "react-redux";
import { selectCartCount } from "../features/cart/cartSlice";
import {
  cartOpened,
  themeToggled,
} from "../features/ui/uiSlice";

function Header({ searchValue, onSearchChange, onToggleSidebar }) {
  const dispatch = useDispatch();

  const cartCount = useSelector(selectCartCount);
  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] h-16 border-b shadow-sm sm:h-20 ${
        isDark
          ? "border-[#53675B] bg-[#1D2D24] text-[#F5F0E6]"
          : "border-[#E9DFCE] bg-[#FFFCF8] text-[#493326]"
      }`}
    >
      <div className="flex h-full items-center gap-3 px-3 sm:gap-5 sm:px-6 lg:px-8">
        {/* Menu */}
        <button
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
            isDark
              ? "text-[#F5F0E6] hover:bg-[#364A3E]"
              : "text-[#064E3B] hover:bg-[#F0E9DC]"
          }`}
        >
          <FontAwesomeIcon icon={faBars} className="text-lg" />
        </button>

        {/* Logo */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064E3B] text-[#D6B98C]">
            <FontAwesomeIcon icon={faStore} />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-[#064E3B]">
            Isoko
          </span>
        </div>

        {/* Search */}
        <div className="mx-auto hidden max-w-xl flex-1 md:block">
          <div
            className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 ${
              isDark
                ? "border-[#53675B] bg-[#26372F]"
                : "border-[#E9DFCE] bg-white"
            }`}
          >
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="text-[#D6B98C]"
            />

            <input
              type="text"
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search products..."
              className={`w-full bg-transparent text-sm outline-none ${
                isDark
                  ? "text-[#F5F0E6] placeholder:text-[#9BA99E]"
                  : "text-[#493326] placeholder:text-[#A08D76]"
              }`}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
          <button
            aria-label="Notifications"
            className={`hidden h-10 w-10 items-center justify-center rounded-xl transition sm:flex ${
              isDark
                ? "hover:bg-[#364A3E]"
                : "hover:bg-[#F0E9DC]"
            }`}
          >
            <FontAwesomeIcon icon={faBell} />
          </button>

          <button
            onClick={() => dispatch(cartOpened())}
            aria-label="Open shopping cart"
            className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition ${
              isDark
                ? "hover:bg-[#364A3E]"
                : "hover:bg-[#F0E9DC]"
            }`}
          >
            <FontAwesomeIcon
              icon={faCartShopping}
              className="text-lg text-[#064E3B]"
            />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D6B98C] px-1 text-[10px] font-bold text-[#493326]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => dispatch(themeToggled())}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064E3B] text-[#D6B98C] transition hover:bg-[#176B45]"
          >
            <FontAwesomeIcon icon={isDark ? faSun : faMoon} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
