
import { useEffect, useState } from "react";
import {
  FaFilter,
  FaRedo,
  FaTags,
  FaMoneyBillWave,
  FaShoppingBag,
  FaCheckCircle,
} from "react-icons/fa";

const FilterSidebar = ({
  categories = [],
  params = {},
  onChange,
  onClear,
}) => {
  const [minPrice, setMinPrice] = useState(params.minPrice || "");
  const [maxPrice, setMaxPrice] = useState(params.maxPrice || "");

  useEffect(() => {
    setMinPrice(params.minPrice || "");
    setMaxPrice(params.maxPrice || "");
  }, [params.minPrice, params.maxPrice]);

  const applyPrice = () => {
    onChange({ minPrice, maxPrice });
  };

  const titleStyle =
    "mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-white";

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-[#191a1e] px-3 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-yellow-400";

  const labelStyle =
    "flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm text-gray-400 transition hover:bg-yellow-400/10 hover:text-yellow-400";

  return (
    <aside className="space-y-7 rounded-2xl border border-white/10 bg-[#111215] p-5 shadow-xl">

      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-white/10 pb-5">

        <h2 className="flex items-center gap-3 text-xl font-black text-white">
          <FaFilter className="text-yellow-400" />
          Filters
        </h2>

        <button
          type="button"
          onClick={onClear}
          className="text-xs font-bold text-yellow-400 transition hover:text-white"
        >
          Reset All
        </button>

      </div>

      {/* CATEGORY */}
      <div>

        <h3 className={titleStyle}>
          <FaTags className="text-yellow-400" />
          Categories
        </h3>

        <label className={labelStyle}>
          <input
            type="radio"
            name="category"
            checked={!params.category}
            onChange={() => onChange({ category: "" })}
            className="accent-yellow-400"
          />

          All Products
        </label>

        {categories.map((category) => (
          <label
            key={category._id}
            className={labelStyle}
          >

            <input
              type="radio"
              name="category"
              value={category._id}
              checked={params.category === category._id}
              onChange={() =>
                onChange({ category: category._id })
              }
              className="accent-yellow-400"
            />

            {category.name}

          </label>
        ))}

      </div>

      <div className="border-t border-white/10" />

      {/* PRICE RANGE */}
      <div>

        <h3 className={titleStyle}>
          <FaMoneyBillWave className="text-yellow-400" />
          Price Range
        </h3>

        <p className="mb-4 text-xs text-gray-500">
          Select your preferred budget in PKR.
        </p>

        <div className="flex gap-2">

          <input
            type="number"
            min="0"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className={inputStyle}
          />

          <input
            type="number"
            min="0"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className={inputStyle}
          />

        </div>

        <button
          type="button"
          onClick={applyPrice}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 py-3 font-black text-black transition hover:bg-yellow-300"
        >
          Apply Price
        </button>

      </div>

      <div className="border-t border-white/10" />

      {/* SHOPPING INFORMATION */}
      <div>

        <h3 className={titleStyle}>
          <FaShoppingBag className="text-yellow-400" />
          Shopping Benefits
        </h3>

        <div className="space-y-4">

          <div className="flex items-center gap-3 text-sm text-gray-400">
            <FaCheckCircle className="text-yellow-400" />
            Quality Products
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-400">
            <FaCheckCircle className="text-yellow-400" />
            Easy Shopping Experience
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-400">
            <FaCheckCircle className="text-yellow-400" />
            Convenient Delivery
          </div>

        </div>

      </div>

      <div className="border-t border-white/10" />

      {/* CLEAR FILTERS */}
      <button
        type="button"
        onClick={onClear}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/15 py-3 font-bold text-gray-300 transition hover:border-yellow-400 hover:bg-yellow-400 hover:text-black"
      >
        <FaRedo />
        Clear All Filters
      </button>

    </aside>
  );
};

export default FilterSidebar;
