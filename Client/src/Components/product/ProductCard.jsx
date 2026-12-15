
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaShoppingBag,
  FaArrowRight,
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";
import { formatPrice } from "../../utils/formatPrice";

const ProductCard = ({ product }) => {
  const image =
    product.images?.[0]?.url ||
    product.image?.url ||
    product.image ||
    "https://placehold.co/600x400?text=Product+Image";

  const price = Number(
    product.discountPrice > 0 &&
    product.discountPrice < product.price
      ? product.discountPrice
      : product.price
  );

  const hasDiscount =
    Number(product.discountPrice) > 0 &&
    Number(product.discountPrice) < Number(product.price);

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.price - product.discountPrice) / product.price) * 100
      )
    : 0;

  const inStock = Number(product.stock) > 0;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#111215] transition duration-500 hover:-translate-y-2 hover:border-yellow-400/60 hover:shadow-2xl hover:shadow-yellow-400/5"
    >
      {/* PRODUCT IMAGE */}
      <div className="relative h-64 overflow-hidden bg-[#191a1e]">

        <img
          src={image}
          alt={product.name || "Product"}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        {/* PRODUCT BADGE */}
        <span className="absolute left-4 top-4 rounded-full bg-yellow-400 px-4 py-1.5 text-xs font-black uppercase tracking-wide text-black">
          {hasDiscount ? "Special Offer" : "Featured"}
        </span>

        {/* DISCOUNT */}
        {hasDiscount && (
          <span className="absolute bottom-4 left-4 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white">
            {discountPercentage}% OFF
          </span>
        )}

        {/* WISHLIST */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          aria-label="Add to wishlist"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur transition hover:bg-yellow-400 hover:text-black"
        >
          <FaHeart />
        </button>

        {/* STOCK STATUS */}
        <span
          className={`absolute bottom-4 right-4 rounded-lg px-3 py-1.5 text-xs font-bold ${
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

        {/* CATEGORY */}
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-[2px] text-yellow-400">
            {product.category?.name || "General Category"}
          </p>

          <div className="flex items-center gap-1 text-xs text-yellow-400">
            <FaStar />
            <span className="text-gray-400">Premium</span>
          </div>
        </div>

        {/* NAME */}
        <h3 className="mt-3 line-clamp-1 text-xl font-black text-white transition group-hover:text-yellow-400">
          {product.name || "Product Name"}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-gray-400">
          {product.description || "Explore quality products at great prices."}
        </p>

        {/* PRICE */}
        <div className="mt-5 border-t border-white/10 pt-5">

          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Our Price
          </p>

          <div className="mt-2 flex items-center gap-3">

            <span className="text-2xl font-black text-yellow-400">
              {formatPrice(price)}
            </span>

            {hasDiscount && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.price)}
              </span>
            )}

          </div>

        </div>

        {/* VIEW PRODUCT */}
        <div
          className={`mt-6 flex items-center justify-center gap-3 rounded-xl py-3.5 font-bold transition duration-300 ${
            inStock
              ? "bg-yellow-400 text-black group-hover:bg-yellow-300"
              : "bg-white/10 text-gray-500"
          }`}
        >
          {inStock ? (
            <>
              <FaShoppingBag />
              View Product
              <FaArrowRight className="transition group-hover:translate-x-1" />
            </>
          ) : (
            "Currently Unavailable"
          )}
        </div>

        {/* FOOTER */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
          <FaCheckCircle className="text-yellow-400" />
          Quality Shopping Experience
        </div>

      </div>
    </Link>
  );
};

export default ProductCard;
