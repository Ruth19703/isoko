
const products = [
  {
    name: "Fresh Fruits",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1000",
  },
  {
    name: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1000",
  },
  {
    name: "Groceries",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000",
  },
  {
    name: "Food",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000",
  },
  {
    name: "Bakery",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000",
  },
  {
    name: "Drinks",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=1000",
  },
  {
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000",
  },
  {
    name: "Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000",
  },
  {
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000",
  },
  {
    name: "Beauty",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000",
  },
  {
    name: "Home Products",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1000",
  },
];

export default function EntryPage({ onEnter }) {
  const imageSet = [...products, ...products];

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#064E3B] text-[#FFFCF8]">

      <style>{`
        @keyframes isokoMoveLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes isokoMoveRight {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        .isoko-track-left {
          animation: isokoMoveLeft 75s linear infinite;
        }

        .isoko-track-right {
          animation: isokoMoveRight 85s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .isoko-track-left,
          .isoko-track-right {
            animation: none;
          }
        }
      `}</style>

      {/* Full-screen moving product background */}
      <div
        className="absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden"
        aria-hidden="true"
      >
        {/* First moving row */}
        <div className="isoko-track-left flex h-[52vh] w-max shrink-0 gap-3">
          {imageSet.map((product, index) => (
            <div
              key={`top-${product.name}-${index}`}
              className="h-full w-[75vw] shrink-0 overflow-hidden rounded-2xl sm:w-[45vw] lg:w-[30vw]"
            >
              <img
                src={product.image}
                alt=""
                loading={index < 4 ? "eager" : "lazy"}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Second moving row */}
        <div className="isoko-track-right flex h-[52vh] w-max shrink-0 gap-3">
          {[...imageSet].reverse().map((product, index) => (
            <div
              key={`bottom-${product.name}-${index}`}
              className="h-full w-[75vw] shrink-0 overflow-hidden rounded-2xl sm:w-[45vw] lg:w-[30vw]"
            >
              <img
                src={product.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Deep green overlay */}
      <div className="absolute inset-0 bg-[#064E3B]/65" />

      {/* Dark gradient for text visibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1D2D24]/85 via-[#064E3B]/45 to-[#1D2D24]/85" />

      {/* Welcome content */}
      <section className="relative z-10 mx-4 w-full max-w-4xl py-16 text-center">

        {/* Brand icon */}
        <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D6B98C]/60 bg-[#D6B98C]/15 text-3xl text-[#D6B98C] shadow-lg backdrop-blur-md">
          <span aria-hidden="true">🛍️</span>
        </div>

        <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-[#D6B98C] sm:text-sm">
          Discover • Shop • Enjoy
        </p>

        <h1 className="text-5xl font-extrabold tracking-tight text-[#FFFCF8] sm:text-6xl md:text-8xl">
          Welcome to{" "}
          <span className="text-[#D6B98C]">Isoko</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#FFFCF8]/90 sm:text-lg md:text-xl">
          Your marketplace, your choice. Discover fresh food,
          groceries, fashion, electronics, beauty products and
          everyday essentials, all in one place.
        </p>

        <button
          onClick={onEnter}
          className="mt-10 inline-flex items-center gap-3 rounded-xl bg-[#064E3B] px-8 py-4 text-sm font-extrabold text-[#FFFCF8] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#176B45] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#D6B98C] sm:text-base"
        >
          Explore Marketplace
          <span aria-hidden="true">→</span>
        </button>

        <p className="mt-8 text-xs tracking-wide text-[#FFFCF8]/70">
          Find what you love. Shop with ease.
        </p>
      </section>

      {/* Footer */}
      <div className="pointer-events-none absolute bottom-5 left-0 right-0 z-10 text-center text-xs text-[#FFFCF8]/70">
        © {new Date().getFullYear()} Isoko Marketplace. All rights reserved.
      </div>
    </main>
  );
}
