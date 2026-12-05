
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faStore,
  faLayerGroup,
  faBox,
  faChevronLeft,
} from "@fortawesome/free-solid-svg-icons";

import { useSelector } from "react-redux";

const navigationItems = [
  { id: "home", label: "Home", icon: faHouse },
  { id: "products", label: "Shop Products", icon: faStore },
  { id: "categories", label: "Categories", icon: faLayerGroup },
  { id: "orders", label: "My Orders", icon: faBox },
];

function Sidebar({
  isOpen,
  onToggle,
  onClose,
  onHoverOpen,
  onHoverClose,
  activePage = "home",
  onNavigate,
}) {
  const theme = useSelector((state) => state.ui.theme);
  const isDark = theme === "dark";

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 top-16 z-[80] bg-black/40 sm:top-20 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        onMouseEnter={onHoverOpen}
        onMouseLeave={onHoverClose}
        className={`fixed bottom-0 left-0 top-16 z-[90] flex w-64 flex-col border-r shadow-2xl transition-transform duration-300 ease-in-out sm:top-20 ${
          isDark
            ? "border-[#53675B] bg-[#1D2D24] text-[#F5F0E6]"
            : "border-[#E9DFCE] bg-[#FFFCF8] text-[#493326]"
        } ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Sidebar heading */}
        <div
          className={`flex items-center justify-between border-b px-5 py-5 ${
            isDark ? "border-[#53675B]" : "border-[#E9DFCE]"
          }`}
        >
          <div>
            <h2 className="text-lg font-extrabold text-[#064E3B]">
              Isoko Menu
            </h2>
            <p
              className={`mt-1 text-xs ${
                isDark ? "text-[#9BA99E]" : "text-[#A08D76]"
              }`}
            >
              Your marketplace
            </p>
          </div>

          <button
            onClick={onToggle}
            aria-label="Close sidebar"
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
              isDark
                ? "hover:bg-[#364A3E]"
                : "hover:bg-[#F0E9DC]"
            }`}
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 px-3 py-5">
          <p
            className={`mb-4 px-3 text-[10px] font-bold uppercase tracking-widest ${
              isDark ? "text-[#9BA99E]" : "text-[#A08D76]"
            }`}
          >
            Navigation
          </p>

          {navigationItems.map((item) => {
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#064E3B] text-white shadow-sm"
                    : isDark
                      ? "text-[#C5D0C7] hover:bg-[#26372F] hover:text-[#F5F0E6]"
                      : "text-[#493326] hover:bg-[#F0E9DC] hover:text-[#064E3B]"
                }`}
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  className={`w-5 ${
                    isActive ? "text-[#D6B98C]" : ""
                  }`}
                />

                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar footer */}
        <div
          className={`border-t p-4 ${
            isDark ? "border-[#53675B]" : "border-[#E9DFCE]"
          }`}
        >
          <div
            className={`rounded-xl p-4 ${
              isDark ? "bg-[#26372F]" : "bg-[#F0E9DC]"
            }`}
          >
            <p className="text-sm font-bold text-[#064E3B]">
              Welcome to Isoko
            </p>

            <p
              className={`mt-1 text-xs leading-5 ${
                isDark ? "text-[#C5D0C7]" : "text-[#806F59]"
              }`}
            >
              Discover products and enjoy shopping.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
