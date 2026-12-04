
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHouse,
  faStore,
  faLayerGroup,
  faBox,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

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
  return (
    <aside
      className={`shrink-0 overflow-hidden bg-[#064E3B] text-[#E9DFCE] shadow-lg transition-all duration-300 ${
        isOpen ? "w-64" : "w-0"
      }`}
    >
      <div className="flex h-screen w-64 flex-col">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-[#D6B98C]/20 p-6">
          <div>
            <h2 className="text-xl font-bold tracking-widest">
              ISOKO
            </h2>

            <p className="mt-1 text-xs text-[#D6B98C]">
              Rwanda's Online Market
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-xl transition hover:bg-[#176B45]"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 space-y-2 p-4">
          {navigationItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition ${
                activePage === item.page
                  ? "bg-[#D6B98C] font-bold text-[#064E3B]"
                  : "text-[#E9DFCE] hover:bg-[#176B45]"
              }`}
            >
              <FontAwesomeIcon
                icon={item.icon}
                className="w-5"
              />

              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-[#D6B98C]/20 p-5">
          <p className="text-sm font-semibold">
            Welcome to Isoko!
          </p>

          <p className="mt-1 text-xs text-[#D6B98C]">
            Discover products from Rwanda.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
