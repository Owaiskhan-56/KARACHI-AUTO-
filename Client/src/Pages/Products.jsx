
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaShoppingBag,
  FaArrowRight,
  FaFilter,
  FaRedo,
  FaExclamationCircle,
  FaHeart,
  FaTruck,
  FaStar,
  FaShoppingCart,
} from "react-icons/fa";

const API_URL =
  `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/products`;

const money = (value) =>
  Number(value || 0).toLocaleString("en-PK");

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load products from server.");
      }

      const data = await response.json();

      setProducts(
        Array.isArray(data.products) ? data.products : []
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // DYNAMIC CATEGORIES
  const categories = useMemo(() => {
    const values = products.map((product) => {
      if (typeof product.category === "object") {
        return product.category?.name || "";
      }

      return product.category || "";
    });

    return ["All", ...new Set(values.filter(Boolean))];
  }, [products]);

  // SEARCH, FILTER AND SORT
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      result = result.filter((product) =>
        product.name?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      result = result.filter((product) => {
        const productCategory =
          typeof product.category === "object"
            ? product.category?.name
            : product.category;

        return productCategory === category;
      });
    }

    if (sort === "low") {
      result.sort((a, b) => {
        const priceA = Number(a.discountPrice || a.price);
        const priceB = Number(b.discountPrice || b.price);
        return priceA - priceB;
      });
    } else if (sort === "high") {
      result.sort((a, b) => {
        const priceA = Number(a.discountPrice || a.price);
        const priceB = Number(b.discountPrice || b.price);
        return priceB - priceA;
      });
    } else if (sort === "name") {
      result.sort((a, b) =>
        (a.name || "").localeCompare(b.name || "")
      );
    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      );
    }

    return result;
  }, [products, search, category, sort]);

  // RESET FILTERS
  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("newest");
  };

  return (
    <main className="min-h-screen bg-[#08090b] text-white">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#08090b] py-24 md:py-32">

        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-yellow-400/10 blur-[120px]" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-yellow-400/5 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-5 text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[4px] text-yellow-400">
            <FaShoppingBag />
            Premium Online Store
          </span>

          <h1 className="mt-8 text-5xl font-black uppercase sm:text-7xl md:text-8xl leading-tight">
            DISCOVER
            <span className="block text-yellow-400">
              YOUR STYLE.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
            Explore our exclusive collection of premium products.
            Quality, style and amazing shopping experiences
            all in one place.
          </p>

          {/* SEARCH BAR */}
          <div className="mx-auto mt-10 flex max-w-2xl items-center gap-3 rounded-2xl border border-white/10 bg-[#141519] p-3 shadow-2xl">

            <FaSearch className="ml-3 text-yellow-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your favourite products..."
              className="w-full bg-transparent px-2 py-3 text-white outline-none placeholder:text-gray-500"
            />

            <button
              type="button"
              onClick={() => setSearch("")}
              className="rounded-xl bg-yellow-400 px-5 py-3 font-bold text-black transition hover:bg-yellow-300"
            >
              Clear
            </button>

          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-gray-400">

            <div className="flex items-center gap-2">
              <FaTruck className="text-yellow-400" />
              Convenient Delivery
            </div>

            <div className="flex items-center gap-2">
              <FaStar className="text-yellow-400" />
              Quality Products
            </div>

            <div className="flex items-center gap-2">
              <FaShoppingBag className="text-yellow-400" />
              Easy Shopping
            </div>

          </div>

        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-20">

        {/* SECTION HEADING */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

          <div>
            <p className="text-xs font-bold uppercase tracking-[4px] text-yellow-400">
              Our Collection
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-5xl">
              EXPLORE
              <span className="text-yellow-400"> PRODUCTS.</span>
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              {filteredProducts.length} products found
            </p>
          </div>

          {/* FILTERS */}
          <div className="flex flex-wrap gap-3">

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#141519] px-4">

              <FaFilter className="text-yellow-400" />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-transparent py-4 text-sm text-white outline-none"
              >
                {categories.map((item) => (
                  <option
                    key={item}
                    value={item}
                    className="bg-[#141519]"
                  >
                    {item}
                  </option>
                ))}
              </select>

            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#141519] px-5 py-4 text-sm text-white outline-none focus:border-yellow-400"
            >
              <option value="newest">Newest First</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>

            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-2 rounded-xl border border-white/10 px-5 py-4 text-sm font-bold text-gray-300 transition hover:bg-yellow-400 hover:text-black"
            >
              <FaRedo />
              Reset
            </button>

          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid min-h-64 place-items-center">
            <div className="text-center">

              <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-yellow-400/20 border-t-yellow-400" />

              <p className="mt-5 font-bold text-yellow-400">
                Loading Premium Products...
              </p>

            </div>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-10 text-center">

            <FaExclamationCircle className="mx-auto text-4xl text-red-400" />

            <h3 className="mt-5 text-2xl font-bold">
              Unable to Load Products
            </h3>

            <p className="mt-3 text-gray-400">{error}</p>

            <button
              type="button"
              onClick={fetchProducts}
              className="mt-7 rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black hover:bg-yellow-300"
            >
              Try Again
            </button>

          </div>
        )}

        {/* PRODUCT GRID */}
        {!loading && !error && filteredProducts.length > 0 && (

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredProducts.map((product) => {

              const image =
                typeof product.image === "string"
                  ? product.image
                  : product.image?.url ||
                    (Array.isArray(product.images)
                      ? product.images[0]?.url || product.images[0]
                      : "");

              const originalPrice = Number(product.price || 0);
              const discountPrice = Number(product.discountPrice || 0);

              const hasDiscount =
                discountPrice > 0 &&
                discountPrice < originalPrice;

              const finalPrice = hasDiscount
                ? discountPrice
                : originalPrice;

              const inStock = Number(product.stock) > 0;

              return (

                <article
                  key={product._id}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111215] transition duration-500 hover:-translate-y-2 hover:border-yellow-400/60 hover:shadow-2xl hover:shadow-yellow-400/5"
                >

                  {/* PRODUCT IMAGE */}
                  <div className="relative aspect-[4/4] overflow-hidden bg-[#191a1e]">

                    {image ? (
                      <img
                        src={image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="grid h-full place-items-center text-6xl text-yellow-400">
                        <FaShoppingBag />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition" />

                    <span className="absolute left-4 top-4 rounded-lg bg-yellow-400 px-3 py-2 text-xs font-black text-black">
                      {hasDiscount ? "SPECIAL DEAL" : "PREMIUM"}
                    </span>

                    <button
                      type="button"
                      aria-label="Wishlist"
                      onClick={() => {
                        window.location.href = "/wishlist";
                      }}
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-yellow-400 hover:text-black"
                    >
                      <FaHeart />
                    </button>

                    <span
                      className={`absolute bottom-4 right-4 rounded-lg px-3 py-2 text-xs font-bold ${
                        inStock
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {inStock ? "IN STOCK" : "OUT OF STOCK"}
                    </span>

                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="p-5">

                    <p className="text-xs font-bold uppercase tracking-widest text-yellow-400">
                      {typeof product.category === "object"
                        ? product.category?.name
                        : product.category || "Collection"}
                    </p>

                    <h3 className="mt-3 line-clamp-1 text-xl font-black text-white">
                      {product.name}
                    </h3>

                    <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-6 text-gray-400">
                      {product.description || "Discover this premium product."}
                    </p>

                    {/* PRICE */}
                    <div className="mt-5 border-t border-white/10 pt-5">

                      <div className="flex items-center justify-between gap-2">

                        <div>
                          <p className="text-xs text-gray-500">
                            Price
                          </p>

                          <p className="mt-1 text-xl font-black text-yellow-400">
                            Rs. {money(finalPrice)}
                          </p>
                        </div>

                        {hasDiscount && (
                          <div className="text-right">
                            <p className="text-xs text-gray-500">
                              Original Price
                            </p>

                            <p className="text-sm text-gray-500 line-through">
                              Rs. {money(originalPrice)}
                            </p>
                          </div>
                        )}

                      </div>

                      {/* PRODUCT BUTTON */}
                      <Link
                        to="/contact"
                        className={`mt-6 flex w-full items-center justify-center gap-3 rounded-xl py-4 text-sm font-black transition ${
                          inStock
                            ? "bg-yellow-400 text-black hover:bg-yellow-300"
                            : "pointer-events-none bg-white/10 text-gray-500"
                        }`}
                      >
                        {inStock ? "ORDER / ENQUIRE" : "OUT OF STOCK"}

                        <FaArrowRight />
                      </Link>

                    </div>

                  </div>
                </article>
              );
            })}

          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && filteredProducts.length === 0 && (

          <div className="rounded-3xl border border-white/10 bg-[#111215] px-5 py-20 text-center">

            <FaShoppingBag className="mx-auto text-6xl text-yellow-400" />

            <h3 className="mt-7 text-2xl font-black text-white">
              NO PRODUCTS FOUND
            </h3>

            <p className="mt-3 text-gray-400">
              Try another search or change your filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-7 rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black hover:bg-yellow-300"
            >
              Show All Products
            </button>

          </div>
        )}

      </section>

      {/* BOTTOM BANNER */}
      <section className="relative overflow-hidden bg-yellow-400 px-5 py-20 text-center">

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border-[40px] border-black/5" />

        <div className="relative z-10">

          <p className="text-xs font-black uppercase tracking-[5px] text-black/60">
            Your Shopping Destination
          </p>

          <h2 className="mt-5 text-3xl font-black text-black sm:text-5xl">
            FIND SOMETHING YOU LOVE.
          </h2>

          <p className="mt-4 text-black/70">
            Explore our collection and discover your next favourite product.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-black px-8 py-4 font-black text-yellow-400 transition hover:bg-gray-900"
          >
            CONTACT US
            <FaArrowRight />
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Products;
