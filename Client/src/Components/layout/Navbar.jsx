
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Show, UserButton } from "@clerk/react";
import {
  FaSearch,
  FaChevronDown,
  FaArrowRight,
  FaHeart,
  FaShoppingCart,
  FaUserCircle,
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaShoppingBag,
} from "react-icons/fa";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/products", label: "Shop", menu: true },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const desktopLink = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition-all ${
    isActive
      ? "bg-yellow-400 text-black"
      : "text-yellow-400 hover:bg-yellow-400/10 hover:text-white"
  }`;

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const shopRef = useRef(null);
  const searchRef = useRef(null);

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setShopOpen(false);
    setSearchOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  // Outside click and Escape
  useEffect(() => {
    const onClick = (e) => {
      if (shopRef.current && !shopRef.current.contains(e.target)) {
        setShopOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") {
        setShopOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Mobile scroll lock
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Search focus
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  // Product search
  const submitSearch = (e) => {
    e.preventDefault();

    const q = query.trim();

    if (!q) return;

    navigate(`/products?search=${encodeURIComponent(q)}`);

    setQuery("");
  };

  /* ---------- WISHLIST, CART AND PROFILE: UNCHANGED ---------- */

  const lastThree = (
    <div className="flex items-center gap-4 text-yellow-400">

      <Link
        to="/wishlist"
        aria-label="Wishlist"
        className="text-lg transition hover:text-white"
      >
        <FaHeart />
      </Link>

      <Link
        to="/cart"
        aria-label="Cart"
        className="text-lg transition hover:text-white"
      >
        <FaShoppingCart />
      </Link>

      <Show when="signed-in">
        <UserButton />
      </Show>

      <Show when="signed-out">
        <Link
          to="/sign-in"
          aria-label="Sign in"
          className="text-2xl transition hover:text-white"
        >
          <FaUserCircle />
        </Link>
      </Show>

    </div>
  );

  /* --------------------------------------------------------- */

  return (
    <header className="sticky top-0 z-50">

      {/* TOP INFORMATION BAR */}

      <div className="hidden border-b border-white/5 bg-[#08090b] text-xs text-gray-400 md:block">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">

          <span className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-yellow-400" />
            Your Shopping Destination · Karachi, Pakistan
          </span>

          <span className="flex items-center gap-2">
            <FaPhoneAlt className="text-yellow-400" />
            Customer Support: +92 300 0000000
          </span>

        </div>

      </div>

      {/* MAIN NAVBAR */}

      <nav
        aria-label="Main"
        className={`relative border-b border-white/10 bg-[#08090b]/95 backdrop-blur-xl transition-shadow ${
          scrolled
            ? "shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
            : ""
        }`}
      >

        {/* ANIMATION */}

        <style>{`
          @keyframes nav-line-sweep {
            0% { transform: translateX(-30vw); opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { transform: translateX(110vw); opacity: 0; }
          }

          .nav-line {
            animation-name: nav-line-sweep;
            animation-iteration-count: infinite;
            animation-timing-function: ease-in-out;
          }

          @media (prefers-reduced-motion: reduce) {
            .nav-line {
              animation: none;
              opacity: 0;
            }
          }
        `}</style>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {[
            { top: "18%", w: "22vw", d: "7s", delay: "-1s" },
            { top: "34%", w: "14vw", d: "9s", delay: "-5s" },
            { top: "50%", w: "28vw", d: "11s", delay: "-8s" },
            { top: "66%", w: "16vw", d: "8s", delay: "-3s" },
            { top: "82%", w: "24vw", d: "10s", delay: "-6s" },
          ].map((l, i) => (
            <span
              key={i}
              className="nav-line absolute left-0 h-px bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent"
              style={{
                top: l.top,
                width: l.w,
                animationDuration: l.d,
                animationDelay: l.delay,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto flex h-[75px] max-w-7xl items-center justify-between px-5 md:px-6">

          {/* LOGO */}

          <Link to="/" className="group flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-400 text-xl text-black transition group-hover:rotate-6">
              <FaShoppingBag />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-wider text-white">
                KARACHI
                <span className="text-yellow-400"> STORE</span>
              </h1>

              <p className="text-[9px] font-bold uppercase tracking-[3px] text-gray-500">
                Premium Shopping
              </p>
            </div>

          </Link>

          {/* DESKTOP LINKS */}

          <div className="hidden items-center gap-1 lg:flex">

            {links.map((l) =>
              l.menu ? (

                <div key={l.to} ref={shopRef} className="relative">

                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={shopOpen}
                    onClick={() => setShopOpen((v) => !v)}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                      shopOpen || location.pathname.startsWith("/products")
                        ? "bg-yellow-400 text-black"
                        : "text-yellow-400 hover:bg-yellow-400/10 hover:text-white"
                    }`}
                  >
                    Shop

                    <FaChevronDown
                      className={`text-[10px] transition-transform ${
                        shopOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {shopOpen && (

                    <div className="absolute left-1/2 top-full mt-4 w-72 -translate-x-1/2 rounded-2xl border border-yellow-400/20 bg-[#111215] p-5 shadow-2xl">

                      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-yellow-400">
                        Explore Store
                      </p>

                      <Link
                        to="/products"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-300 transition hover:bg-yellow-400 hover:text-black"
                      >
                        <FaShoppingBag />
                        All Products
                        <FaArrowRight className="ml-auto text-xs" />
                      </Link>

                      <Link
                        to="/cart"
                        className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-300 transition hover:bg-yellow-400 hover:text-black"
                      >
                        <FaShoppingCart />
                        Shopping Cart
                        <FaArrowRight className="ml-auto text-xs" />
                      </Link>

                      <Link
                        to="/wishlist"
                        className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-300 transition hover:bg-yellow-400 hover:text-black"
                      >
                        <FaHeart />
                        My Wishlist
                        <FaArrowRight className="ml-auto text-xs" />
                      </Link>

                    </div>
                  )}

                </div>

              ) : (

                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={desktopLink}
                >
                  {l.label}
                </NavLink>

              )
            )}

          </div>

          {/* RIGHT SIDE */}

          <div className="flex items-center gap-4 md:gap-5">

            {/* SEARCH */}

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              aria-expanded={searchOpen}
              className="text-lg text-yellow-400 transition hover:text-white"
            >
              {searchOpen ? <FaTimes /> : <FaSearch />}
            </button>

            {/* SHOP NOW */}

            <Link
              to="/products"
              className="hidden items-center gap-2 rounded-full bg-yellow-400 px-5 py-2.5 text-sm font-black text-black transition hover:bg-yellow-300 xl:flex"
            >
              Shop Now
              <FaArrowRight className="text-xs" />
            </Link>

            <span className="hidden h-6 w-px bg-white/20 md:block" />

            {/* WISHLIST CART PROFILE */}

            {lastThree}

            {/* MOBILE BUTTON */}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="text-xl text-yellow-400 lg:hidden"
            >
              <FaBars />
            </button>

          </div>

        </div>

        {/* SEARCH BAR */}

        {searchOpen && (

          <div className="relative border-t border-white/10 bg-[#111215]">

            <form
              onSubmit={submitSearch}
              className="mx-auto flex max-w-3xl items-center gap-3 px-6 py-5"
            >

              <FaSearch className="text-yellow-400" />

              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your favourite products..."
                className="flex-1 bg-transparent text-white outline-none placeholder:text-gray-500"
              />

              <button
                type="submit"
                className="rounded-full bg-yellow-400 px-6 py-2.5 text-sm font-bold text-black transition hover:bg-yellow-300"
              >
                Search
              </button>

            </form>

          </div>
        )}

      </nav>

      {/* MOBILE DRAWER */}

      {mobileOpen && (

        <div className="fixed inset-0 z-[60] lg:hidden">

          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />

          <aside className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col border-l border-yellow-400/20 bg-[#0d0e10] p-6">

            {/* MOBILE HEADER */}

            <div className="mb-8 flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-400 text-black">
                  <FaShoppingBag />
                </div>

                <span className="font-black text-white">
                  KARACHI <span className="text-yellow-400">STORE</span>
                </span>

              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="text-xl text-yellow-400"
              >
                <FaTimes />
              </button>

            </div>

            {/* MOBILE LINKS */}

            <nav
              aria-label="Mobile"
              className="flex-1 space-y-2 overflow-y-auto"
            >

              {links.map((l) => (

                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-4 text-base font-bold transition ${
                      isActive
                        ? "bg-yellow-400 text-black"
                        : "text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"
                    }`
                  }
                >
                  {l.label}
                </NavLink>

              ))}

              <div className="my-5 border-t border-white/10" />

              <p className="px-4 pb-2 text-xs font-bold uppercase tracking-[3px] text-gray-500">
                Your Account
              </p>

              <Link
                to="/wishlist"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"
              >
                <FaHeart />
                Wishlist
              </Link>

              <Link
                to="/cart"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"
              >
                <FaShoppingCart />
                Shopping Cart
              </Link>

            </nav>

            {/* MOBILE SHOP BUTTON */}

            <Link
              to="/products"
              className="mt-6 flex items-center justify-center gap-3 rounded-xl bg-yellow-400 py-4 font-black text-black transition hover:bg-yellow-300"
            >
              Start Shopping
              <FaArrowRight />
            </Link>

            <a
              href="tel:+923000000000"
              className="mt-5 text-center text-sm text-gray-400"
            >
              Customer Support: <span className="text-yellow-400">+92 300 0000000</span>
            </a>

          </aside>

        </div>

      )}

    </header>
  );
};

export default Navbar;
