import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaHeart,
  FaSearch,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaArrowRight,
} from "react-icons/fa";
import { Show, UserButton } from "@clerk/react";

/* ---------- Edit these ---------- */
const PHONE = "+92 300 0000000";

const brandItems = (brands) =>
  brands.map((b) => [b, `/products?category=cars&brand=${encodeURIComponent(b)}`]);

const CARS = {
  label: "Cars",
  to: "/products?category=cars",
  columns: [
    { title: "Brand", items: brandItems(["Toyota", "Suzuki", "Honda", "Hyundai", "KIA", "MG", "Changan"]) },
    {
      title: "Body type",
      items: ["Sedan", "Hatchback", "SUV", "Crossover", "Pickup"].map((t) => [t, `/products?category=cars&type=${t}`]),
    },
    {
      title: "Budget",
      items: [
        ["Under 20 lac", "/products?category=cars&max=2000000"],
        ["20 – 40 lac", "/products?category=cars&min=2000000&max=4000000"],
        ["40 – 80 lac", "/products?category=cars&min=4000000&max=8000000"],
        ["Above 80 lac", "/products?category=cars&min=8000000"],
      ],
    },
  ],
};

const PLAIN = [
  { name: "Products", path: "/products" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

/* shared classes */
const pill = "rounded-full px-3.5 py-1.5 text-[15px] font-medium transition-colors";
const pillIdle = "text-white/85 hover:bg-white/10 hover:text-white";
const pillActive = "bg-white/10 text-gold";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [accordion, setAccordion] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  const headerRef = useRef(null);
  const searchRef = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setMega(false);
    setDrawer(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const down = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMega(false);
    };
    const key = (e) => {
      if (e.key === "Escape") {
        setMega(false);
        setDrawer(false);
        setSearchOpen(false);
      }
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("keydown", key);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMega(true);
  };
  // small delay so the pointer can travel from the button to the panel
  const closeMega = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 120);
  };

  const submitSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    navigate(`/products?search=${encodeURIComponent(term)}`);
    setQ("");
  };

  const carsActive = mega || new URLSearchParams(location.search).get("category") === "cars";

  return (
    <header ref={headerRef} className="sticky top-0 z-50 text-white">
      <style>{`
        @keyframes ka-drop { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
        .ka-drop { animation: ka-drop .18s ease-out; }
        @media (prefers-reduced-motion: reduce) { .ka-drop { animation: none; } }
      `}</style>

      {/* Utility strip */}
      <div
        className={`hidden overflow-hidden bg-neutral-900 text-xs text-white/75 transition-[max-height] duration-300 md:block ${
          scrolled ? "max-h-0" : "max-h-9"
        }`}
      >
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-4">
          <span className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-gold" aria-hidden="true" />
            Showroom open Mon – Sat, 10am – 8pm · Karachi, Sindh
          </span>
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="flex items-center gap-2 font-medium text-gold hover:underline"
          >
            <FaPhoneAlt className="text-[10px]" aria-hidden="true" />
            {PHONE}
          </a>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`relative bg-black transition-shadow duration-300 ${
          scrolled ? "shadow-[0_10px_30px_-12px_rgba(0,0,0,0.55)]" : "shadow-md"
        }`}
      >
        {/* gold hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"
        />

        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 transition-[height] duration-300 ${
            scrolled ? "h-14" : "h-[68px]"
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center gap-2.5 text-xl font-bold tracking-tight">
            <span className="h-6 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>
              Karachi <span className="text-gold">Auto</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <NavLink to="/" end className={({ isActive }) => `${pill} ${isActive ? pillActive : pillIdle}`}>
              Home
            </NavLink>

            <div className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
              <button
                type="button"
                aria-expanded={mega}
                aria-haspopup="true"
                onClick={() => setMega((v) => !v)}
                className={`${pill} flex items-center gap-1.5 ${carsActive ? pillActive : pillIdle}`}
              >
                Cars
                <FaChevronDown className={`text-[10px] transition-transform ${mega ? "rotate-180" : ""}`} />
              </button>
            </div>

            {PLAIN.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                className={({ isActive }) =>
                  `${pill} ${isActive && !location.search ? pillActive : pillIdle}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <form onSubmit={submitSearch} role="search" className="flex items-center">
              <div className={`overflow-hidden transition-all duration-300 ${searchOpen ? "w-36 sm:w-60" : "w-0"}`}>
                <input
                  ref={searchRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onBlur={() => !q && setSearchOpen(false)}
                  placeholder="Search cars"
                  aria-label="Search cars"
                  tabIndex={searchOpen ? 0 : -1}
                  className="h-9 w-full rounded-full bg-white/15 px-4 text-sm text-white placeholder:text-white/60 focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              <button
                type={searchOpen && q ? "submit" : "button"}
                aria-label="Search"
                onClick={() => !q && setSearchOpen((v) => !v)}
                className="grid h-9 w-9 place-items-center rounded-full text-lg transition-colors hover:bg-white/10 hover:text-gold"
              >
                <FaSearch />
              </button>
            </form>

            <Link
              to="/sell"
              className="hidden items-center gap-2 rounded bg-gold px-4 py-1.5 text-sm font-semibold text-primary-dark shadow-sm transition hover:-translate-y-px hover:brightness-110 xl:flex"
            >
              Sell your vehicle
              <FaArrowRight className="text-[10px]" aria-hidden="true" />
            </Link>

            <span className="hidden h-6 w-px bg-white/20 sm:block" aria-hidden="true" />

            {/* ===== Original 3 corner buttons (unchanged) ===== */}
            <div className="flex items-center gap-4 text-lg">
              <Link to="/wishlist" className="hover:text-gold"><FaHeart /></Link>
              <Link to="/cart" className="hover:text-gold"><FaShoppingCart /></Link>

              {/* Signed in: profile button with sign out */}
              <Show when="signed-in">
                <UserButton />
              </Show>

              {/* Signed out: sign in link */}
              <Show when="signed-out">
                <Link
                  to="/sign-in"
                  className="rounded bg-gold px-4 py-1 text-sm font-semibold text-primary-dark"
                >
                  Sign In
                </Link>
              </Show>
            </div>
            {/* ================================================= */}

            <button
              type="button"
              aria-expanded={drawer}
              aria-label={drawer ? "Close menu" : "Open menu"}
              onClick={() => setDrawer((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full text-xl hover:bg-white/10 hover:text-gold lg:hidden"
            >
              {drawer ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mega menu (desktop) */}
        {mega && (
          <div
            className="ka-drop absolute inset-x-0 top-full hidden border-t border-white/10 bg-white text-black shadow-2xl lg:block"
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
          >
            <div className="mx-auto grid max-w-6xl grid-cols-[repeat(3,1fr)_250px] gap-10 px-4 py-8">
              {CARS.columns.map((col) => (
                <div key={col.title}>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-black">
                    <span className="h-3.5 w-1 rounded-full bg-gold" aria-hidden="true" />
                    {col.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.items.map(([label, to]) => (
                      <li key={label}>
                        <Link
                          to={to}
                          className="inline-block text-[15px] text-black/70 transition-all hover:translate-x-1 hover:text-black"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <Link
                to={CARS.to}
                className="group flex flex-col justify-between rounded-xl bg-gradient-to-br from-neutral-900 to-black p-5 text-white ring-1 ring-gold/40"
              >
                <span className="text-lg font-bold">All cars</span>
                <span>
                  <span className="block text-sm text-white/75">Every car in stock, newest first.</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                    Browse now
                    <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </div>
          </div>
        )}

        {/* Mobile drawer */}
        {drawer && (
          <div className="ka-drop absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto bg-white text-black shadow-2xl lg:hidden">
            <form onSubmit={submitSearch} role="search" className="border-b border-black/5 p-4">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search cars"
                aria-label="Search cars"
                className="h-11 w-full rounded-lg border border-black/15 px-4 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </form>

            <ul className="px-4 py-2">
              <li>
                <NavLink to="/" end className="block py-3 text-base font-medium">Home</NavLink>
              </li>

              <li className="border-t border-black/5">
                <button
                  type="button"
                  aria-expanded={accordion}
                  onClick={() => setAccordion((v) => !v)}
                  className="flex w-full items-center justify-between py-3 text-base font-medium"
                >
                  Cars
                  <FaChevronDown className={`text-xs transition-transform ${accordion ? "rotate-180" : ""}`} />
                </button>
                {accordion && (
                  <div className="pb-3 pl-3">
                    <Link to={CARS.to} className="block py-2 font-semibold text-black">All cars</Link>
                    {CARS.columns.map((col) => (
                      <div key={col.title} className="py-2">
                        <p className="mb-1 text-xs font-semibold text-black/50">{col.title}</p>
                        <div className="flex flex-wrap gap-2">
                          {col.items.map(([label, to]) => (
                            <Link key={label} to={to} className="rounded-full border border-black/15 px-3 py-1 text-sm">
                              {label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </li>

              {PLAIN.map((link) => (
                <li key={link.path} className="border-t border-black/5">
                  <NavLink to={link.path} end className="block py-3 text-base font-medium">{link.name}</NavLink>
                </li>
              ))}
            </ul>

            <div className="p-4">
              <Link to="/sell" className="block rounded-lg bg-black py-3 text-center font-semibold text-white">
                Sell your vehicle
              </Link>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="mt-3 block py-2 text-center text-sm text-black">
                Call {PHONE}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
