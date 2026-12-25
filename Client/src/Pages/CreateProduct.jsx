
import React, { useState } from "react";
import { useAuth } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const API =
  (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

const CreateProduct = () => {
  const { getToken } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    discountPrice: "0",
    category: "",
    gender: "Men",
    fabric: "",
    embroidery: "",
    sizes: "",
    colors: "",
    stock: "0",
    isFeatured: false,
  });

  const inputStyle =
    "w-full rounded-xl border border-gray-700 bg-[#171717] p-3 text-white outline-none focus:border-yellow-400";

  const labelStyle = "mb-2 block text-sm font-semibold text-gray-300";

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!images.length) {
      toast.error("Please select at least one image");
      return;
    }

    if (Number(form.discountPrice) < 0 || Number(form.price) <= 0) {
      toast.error("Please enter a valid price");
      return;
    }

    if (
      Number(form.discountPrice) > 0 &&
      Number(form.discountPrice) >= Number(form.price)
    ) {
      toast.error("Discount must be lower than regular price");
      return;
    }

    try {
      setLoading(true);

      const token = await getToken();

      if (!token) {
        toast.error("Please sign in first");
        return;
      }

      const data = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        data.append(key, String(value));
      });

      images.forEach((image) => data.append("images", image));

      const response = await fetch(`${API}/products`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Product creation failed");
      }

      toast.success("Product created successfully!");
      navigate("/products");
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">

        <p className="mb-3 font-bold uppercase tracking-[4px] text-yellow-400">
          Admin Dashboard
        </p>

        <h1 className="mb-3 text-4xl font-black">
          Create <span className="text-yellow-400">Product</span>
        </h1>

        <p className="mb-8 text-gray-400">
          Add a new product to your store.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-3xl border border-gray-800 bg-[#101010] p-6 md:p-9"
        >
          {/* Product Information */}
          <section>
            <h2 className="mb-5 text-xl font-bold text-yellow-400">
              Product Information
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className={labelStyle}>Product Name *</label>
                <input
                  className={inputStyle}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Premium Sindhi Ajrak Dress"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelStyle}>Description *</label>
                <textarea
                  className={inputStyle}
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe your product..."
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Category ID *</label>
                <input
                  className={inputStyle}
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="MongoDB Category ID"
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Gender *</label>
                <select
                  className={inputStyle}
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                >
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Unisex">Unisex</option>
                </select>
              </div>
            </div>
          </section>

          <div className="border-t border-gray-800" />

          {/* Pricing */}
          <section>
            <h2 className="mb-5 text-xl font-bold text-yellow-400">
              Pricing & Stock
            </h2>

            <div className="grid gap-5 md:grid-cols-3">
              <div>
                <label className={labelStyle}>Price (PKR) *</label>
                <input
                  type="number"
                  min="0.01"
                  className={inputStyle}
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="5000"
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Discount Price</label>
                <input
                  type="number"
                  min="0"
                  className={inputStyle}
                  name="discountPrice"
                  value={form.discountPrice}
                  onChange={handleChange}
                  placeholder="4500"
                />
              </div>

              <div>
                <label className={labelStyle}>Stock *</label>
                <input
                  type="number"
                  min="0"
                  className={inputStyle}
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </section>

          <div className="border-t border-gray-800" />

          {/* Clothing Details */}
          <section>
            <h2 className="mb-5 text-xl font-bold text-yellow-400">
              Clothing Details
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelStyle}>Fabric</label>
                <input
                  className={inputStyle}
                  name="fabric"
                  value={form.fabric}
                  onChange={handleChange}
                  placeholder="Ajrak, Cotton, Silk"
                />
              </div>

              <div>
                <label className={labelStyle}>Embroidery</label>
                <input
                  className={inputStyle}
                  name="embroidery"
                  value={form.embroidery}
                  onChange={handleChange}
                  placeholder="Sindhi Embroidery"
                />
              </div>

              <div>
                <label className={labelStyle}>Sizes</label>
                <input
                  className={inputStyle}
                  name="sizes"
                  value={form.sizes}
                  onChange={handleChange}
                  placeholder="S, M, L, XL"
                />
              </div>

              <div>
                <label className={labelStyle}>Colors</label>
                <input
                  className={inputStyle}
                  name="colors"
                  value={form.colors}
                  onChange={handleChange}
                  placeholder="Black, Red, Blue"
                />
              </div>
            </div>
          </section>

          <div className="border-t border-gray-800" />

          {/* Images */}
          <section>
            <h2 className="mb-5 text-xl font-bold text-yellow-400">
              Product Images *
            </h2>

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => {
                const selected = Array.from(e.target.files || []);
                if (selected.length > 5) {
                  toast.error("Maximum 5 images allowed");
                  e.target.value = "";
                  return;
                }
                setImages(selected);
              }}
              className="w-full rounded-xl border border-gray-700 bg-[#171717] p-4 text-gray-300"
            />

            <p className="mt-2 text-sm text-gray-500">
              Select up to 5 product images.
            </p>

            {images.map((image, index) => (
              <p key={index} className="mt-2 text-sm text-yellow-400">
                {image.name}
              </p>
            ))}
          </section>

          {/* Featured */}
          <label className="flex items-center gap-3 rounded-xl border border-gray-800 p-4">
            <input
              type="checkbox"
              name="isFeatured"
              checked={form.isFeatured}
              onChange={handleChange}
              className="h-5 w-5 accent-yellow-400"
            />
            <span>Mark as Featured Product</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-yellow-400 py-4 font-black text-black transition hover:bg-yellow-300 disabled:opacity-50"
          >
            {loading ? "Creating Product..." : "CREATE PRODUCT"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
