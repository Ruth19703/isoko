
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faStore,
  faLayerGroup,
  faBox,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import { useSelector } from "react-redux";

const navigationItems = [
  { label: "Home", icon: faHouse, page: "home" },
  { label: "Shop Products", icon: faStore, page: "products" },
  { label: "Categories", icon: faLayerGroup, page: "categories" },
  { label: "My Orders", icon: faBox, page: "orders" },
];

function Sidebar({
  isOpen,
  onClose,
  activePage = "home",
  onNavigate,
}) {
  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  return (
    <aside
      className={`sticky top-0 h-screen shrink-0 overflow-hidden shadow-xl transition-[width,background-color,color] duration-300 ${
        isDark
          ? "bg-[#14251D] text-[#F5F0E6]"
          : "bg-[#064E3B] text-[#FFFCF8]"
      } ${
        isOpen ? "w-[58vw] sm:w-60 lg:w-64" : "w-0"
      }`}
    >
      <div className="flex h-full w-[58vw] flex-col sm:w-60 lg:w-64">
        {/* Brand */}
        <div
          className={`flex items-center justify-between border-b px-4 py-6 sm:px-5 ${
            isDark ? "border-[#53675B]" : "border-white/10"
          }`}
        >
          <div className="min-w-0">
            <h2 className="text-xl font-extrabold tracking-widest">
              ISOKO
            </h2>

            <p className="mt-1 text-xs text-[#D6B98C]">
              Rwanda's Online Market
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-lg transition hover:bg-white/10"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 space-y-2 overflow-y-auto p-3 sm:p-4">
          {navigationItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition sm:gap-4 sm:px-4 ${
                activePage === item.page
                  ? "bg-[#D6B98C] font-bold text-[#064E3B] shadow-sm"
                  : isDark
                    ? "text-[#E9DFCE] hover:bg-[#26372F]"
                    : "text-[#F5F0E6] hover:bg-white/10"
              }`}
            >
              <FontAwesomeIcon
                icon={item.icon}
                className="w-5 shrink-0"
              />

              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div
          className={`border-t p-4 ${
            isDark ? "border-[#53675B]" : "border-white/10"
          }`}
        >
          <p className="text-sm font-semibold">
            Welcome to Isoko!
          </p>

          <p className="mt-1 text-xs leading-5 text-[#D6B98C]">
            Discover products from Rwanda.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
