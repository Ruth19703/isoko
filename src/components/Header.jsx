
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faStore,
  faMagnifyingGlass,
  faBell,
  faCartShopping,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch, useSelector } from "react-redux";
import { selectCartCount } from "../features/cart/cartSlice";
import { cartOpened } from "../features/ui/uiSlice";

function Header({ onMenuClick, searchValue, onSearchChange }) {
  const dispatch = useDispatch();

  const cartCount = useSelector(selectCartCount);

  return (
    <header className="bg-[#064E3B] text-[#E9DFCE] shadow-lg">
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">

        {/* Logo and Menu */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="rounded-lg p-2 text-xl transition hover:bg-[#176B45]"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>

          <div className="flex items-center gap-2">
            <FontAwesomeIcon
              icon={faStore}
              className="text-2xl text-[#D6B98C]"
            />

            <span className="text-xl font-bold tracking-wider">
              ISOKO
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="hidden max-w-md flex-1 md:block">
          <div className="flex items-center gap-3 rounded-xl bg-[#E9DFCE] px-4 py-3 text-[#064E3B]">
            <FontAwesomeIcon icon={faMagnifyingGlass} />

            <input
              type="text"
              value={searchValue}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              placeholder="Search products..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#806F59]"
            />
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3 md:gap-6">

          <button
            aria-label="Notifications"
            className="relative rounded-lg p-2 transition hover:bg-[#176B45]"
          >
            <FontAwesomeIcon icon={faBell} className="text-xl" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#B58A45]" />
          </button>

          <button
            onClick={() => dispatch(cartOpened())}
            aria-label={`Open cart, ${cartCount} items`}
            className="relative rounded-lg p-2 transition hover:bg-[#176B45]"
          >
            <FontAwesomeIcon
              icon={faCartShopping}
              className="text-xl"
            />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B58A45] px-1 text-xs font-bold text-[#064E3B]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            aria-label="User profile"
            className="rounded-lg p-2 transition hover:bg-[#176B45]"
          >
            <FontAwesomeIcon
              icon={faUserCircle}
              className="text-2xl"
            />
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;
