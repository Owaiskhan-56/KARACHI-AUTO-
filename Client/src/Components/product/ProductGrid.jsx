
import ProductCard from "./ProductCard";
import {
  FaShoppingBag,
  FaSearch,
} from "react-icons/fa";

const ProductGrid = ({ products = [] }) => {
  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#111215] px-5 py-20 text-center">

        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-yellow-400/10">
          <FaShoppingBag className="text-5xl text-yellow-400" />
        </div>

        <h3 className="mt-7 text-2xl font-black text-white">
          No Products Found
        </h3>

        <p className="mt-3 max-w-md text-sm leading-7 text-gray-400">
          We couldn't find any products matching your selection.
          Try changing your filters or explore our other collections.
        </p>

        <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-yellow-400">
          <FaSearch />
          Explore More Products
        </div>

      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

      {products.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
        />
      ))}

    </div>
  );
};

export default ProductGrid;
