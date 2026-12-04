
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHouse,
  faStore,
  faLayerGroup,
  faBox,
  faHeart,
  faGear,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const navigationItems = [
  { label: "Home", icon: faHouse, page: "home" },
  { label: "Shop Products", icon: faStore, page: "products" },
  { label: "Categories", icon: faLayerGroup, page: "categories" },
  { label: "My Orders", icon: faBox, page: "orders" },
  { label: "Wishlist", icon: faHeart, page: "wishlist" },
  { label: "Settings", icon: faGear, page: "settings" },
];

function Sidebar({
  isOpen,
  onClose,
  activePage = "home",
  onNavigate,
}) {
  const handleNavigation = (page) => {
    onNavigate(page);
    onClose();
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-[#064E3B] text-[#E9DFCE] shadow-2xl transition-transform duration-300 lg:sticky lg:top-0 lg:z-30 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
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
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-xl hover:bg-[#176B45] lg:hidden"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-[#D6B98C]">
            Navigation
          </p>

          {navigationItems.map((item) => (
            <button
              key={item.page}
              onClick={() => handleNavigation(item.page)}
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
      </aside>
    </>
  );
}

export default Sidebar;
