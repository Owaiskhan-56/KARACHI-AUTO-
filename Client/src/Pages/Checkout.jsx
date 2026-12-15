
import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth, useUser } from "@clerk/clerk-react";
import {
  ShoppingBag,
  MapPin,
  Phone,
  User,
  CreditCard,
  Truck,
  ShieldCheck,
  ArrowLeft,
  CheckCircle,
  Package,
  Wallet,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const PAYMENT_METHODS = [
  {
    id: "COD",
    label: "Cash on Delivery",
    hint: "Pay when your order arrives.",
    icon: <Truck size={23} />,
  },
  {
    id: "Easypaisa",
    label: "Easypaisa",
    hint: "Pay using your Easypaisa account.",
    icon: <Wallet size={23} />,
  },
];

const emptyForm = {
  name: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
};

const formatPrice = (n) =>
  `Rs. ${Number(n || 0).toLocaleString("en-PK")}`;

const Checkout = () => {
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const { user } = useUser();

  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  // LOAD CART
  useEffect(() => {
    let cancelled = false;

    const loadCart = async () => {
      try {
        const token = await getToken();

        const res = await fetch(`${API}/api/cart`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error("Could not load your cart.");

        const data = await res.json();

        if (!cancelled) {
          setItems(data.items || data.cart?.items || []);
        }
      } catch (err) {
        if (!cancelled) setServerError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadCart();

    return () => {
      cancelled = true;
    };
  }, [getToken]);

  // CLERK USER
  useEffect(() => {
    if (!user) return;

    setForm((prev) => ({
      ...prev,
      name: prev.name || user.fullName || "",
    }));
  }, [user]);

  // LOAD PROFILE
  useEffect(() => {
    let cancelled = false;

    const loadProfile = async () => {
      try {
        const token = await getToken();

        const res = await fetch(`${API}/api/users/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) return;

        const data = await res.json();
        const me = data.user || data;

        if (cancelled) return;

        setForm((prev) => ({
          ...prev,
          name: prev.name || me.name || "",
          phone: prev.phone || me.phone || "",
          address:
            prev.address ||
            (typeof me.address === "string" ? me.address : "") ||
            "",
        }));
      } catch {
        // Optional profile loading.
      }
    };

    loadProfile();

    return () => {
      cancelled = true;
    };
  }, [getToken]);

  const getProduct = (item) => item.product || item;

  // PRICE CALCULATIONS
  const subtotal = useMemo(
    () =>
      items.reduce((sum, item) => {
        const p = getProduct(item);

        return (
          sum +
          Number(p.price || 0) * Number(item.quantity || 1)
        );
      }, 0),
    [items]
  );

  const shipping = subtotal === 0 || subtotal >= 5000 ? 0 : 250;
  const total = subtotal + shipping;

  // FORM CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // VALIDATION
  const validate = () => {
    const next = {};

    if (!form.name.trim()) {
      next.name = "Enter your full name.";
    }

    if (!/^(\+92|0)?3\d{9}$/.test(form.phone.replace(/[\s-]/g, ""))) {
      next.phone = "Enter a valid Pakistani mobile number.";
    }

    if (form.address.trim().length < 10) {
      next.address = "Enter your complete street address.";
    }

    if (!form.city.trim()) {
      next.city = "Enter your city.";
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  // PLACE ORDER
  const handleSubmit = async (e) => {
    e.preventDefault();

    setServerError("");

    if (!validate()) return;

    setSubmitting(true);

    try {
      const token = await getToken();

      const res = await fetch(`${API}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          shippingAddress: {
            name: form.name.trim(),
            phone: form.phone.trim(),
            address: form.address.trim(),
            city: form.city.trim(),
            postalCode: form.postalCode.trim(),
          },
          paymentMethod,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.message || "Could not place your order. Try again."
        );
      }

      const order = data.order || data;

      navigate("/order-success", {
        state: { orderId: order._id },
        replace: true,
      });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="min-h-screen bg-[#08090b] flex flex-col items-center justify-center text-white">
        <div className="w-12 h-12 border-4 border-yellow-400/20 border-t-yellow-400 rounded-full animate-spin" />
        <p className="mt-5 text-gray-400 font-medium">
          Loading your checkout...
        </p>
      </div>
    );
  }

  // EMPTY CART
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#08090b] flex items-center justify-center px-5">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-[#191a1e] rounded-full flex items-center justify-center mx-auto mb-7">
            <ShoppingBag size={42} className="text-yellow-400" />
          </div>

          <h1 className="text-3xl font-black text-white">
            YOUR CART IS EMPTY
          </h1>

          <p className="text-gray-400 mt-4">
            Looks like you haven't added anything to your cart yet.
          </p>

          {serverError && (
            <p className="mt-4 text-sm text-red-400">{serverError}</p>
          )}

          <Link
            to="/products"
            className="inline-flex items-center gap-3 mt-8 bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold hover:bg-yellow-300 transition"
          >
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  // INPUT FIELD
  const field = (name, label, icon, props = {}) => (
    <div className={props.className || ""}>
      <label
        htmlFor={name}
        className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2"
      >
        {icon}
        {label}
      </label>

      <input
        id={name}
        name={name}
        value={form[name]}
        onChange={handleChange}
        aria-invalid={!!errors[name]}
        className={`w-full bg-[#101115] border rounded-xl px-4 py-3.5 text-white placeholder-gray-600 outline-none transition focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/30 ${
          errors[name] ? "border-red-500" : "border-white/10"
        }`}
        {...props.input}
      />

      {errors[name] && (
        <p className="text-red-400 text-xs mt-2">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#08090b] text-white">

      {/* HEADER */}
      <div className="border-b border-white/10 bg-[#0e0f12]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-7 flex items-center justify-between">
          <div>
            <p className="text-yellow-400 font-black text-2xl tracking-wider">
              E-STORE<span className="text-white">.</span>
            </p>
            <p className="text-gray-500 text-xs tracking-[3px] mt-1">
              PREMIUM SHOPPING
            </p>
          </div>

          <div className="flex items-center gap-2 text-green-400 text-sm font-semibold">
            <ShieldCheck size={20} />
            Secure Checkout
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10 py-12">

        {/* PAGE TITLE */}
        <div className="mb-10">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition mb-6 text-sm"
          >
            <ArrowLeft size={17} />
            Back to Cart
          </Link>

          <p className="text-yellow-400 font-bold tracking-[4px] text-sm">
            ALMOST THERE
          </p>

          <h1 className="text-4xl md:text-5xl font-black mt-3">
            COMPLETE YOUR{" "}
            <span className="text-yellow-400">ORDER.</span>
          </h1>

          <p className="text-gray-400 mt-3">
            Enter your delivery details and confirm your purchase.
          </p>
        </div>

        {/* CHECKOUT FORM */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid lg:grid-cols-[1fr_400px] gap-8 items-start"
        >

          <div className="space-y-7">

            {/* DELIVERY DETAILS */}
            <section className="bg-[#111215] border border-white/10 rounded-2xl p-6 md:p-8">

              <div className="flex items-center gap-4 mb-7">
                <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center">
                  <MapPin className="text-yellow-400" size={25} />
                </div>

                <div>
                  <h2 className="text-xl font-bold">
                    Delivery Information
                  </h2>
                  <p className="text-gray-500 text-sm">
                    Where should we deliver your order?
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">

                {field(
                  "name",
                  "Full Name",
                  <User size={16} className="text-yellow-400" />,
                  {
                    className: "sm:col-span-2",
                    input: { autoComplete: "name", placeholder: "Your full name" },
                  }
                )}

                {field(
                  "phone",
                  "Phone Number",
                  <Phone size={16} className="text-yellow-400" />,
                  {
                    input: {
                      type: "tel",
                      autoComplete: "tel",
                      placeholder: "03001234567",
                    },
                  }
                )}

                {field(
                  "city",
                  "City",
                  <MapPin size={16} className="text-yellow-400" />,
                  {
                    input: {
                      autoComplete: "address-level2",
                      placeholder: "Karachi",
                    },
                  }
                )}

                {field(
                  "address",
                  "Complete Street Address",
                  <MapPin size={16} className="text-yellow-400" />,
                  {
                    className: "sm:col-span-2",
                    input: {
                      autoComplete: "street-address",
                      placeholder: "House number, street, area...",
                    },
                  }
                )}

                {field(
                  "postalCode",
                  "Postal Code (Optional)",
                  <Package size={16} className="text-yellow-400" />,
                  {
                    input: {
                      autoComplete: "postal-code",
                      placeholder: "Postal code",
                    },
                  }
                )}

              </div>
            </section>

            {/* PAYMENT METHOD */}
            <section className="bg-[#111215] border border-white/10 rounded-2xl p-6 md:p-8">

              <div className="flex items-center gap-4 mb-7">
                <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center">
                  <CreditCard className="text-yellow-400" size={25} />
                </div>

                <div>
                  <h2 className="text-xl font-bold">
                    Payment Method
                  </h2>
                  <p className="text-gray-500 text-sm">
                    Select your preferred payment option.
                  </p>
                </div>
              </div>

              <div className="space-y-4">

                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-4 p-5 rounded-xl border cursor-pointer transition duration-300 ${
                      paymentMethod === method.id
                        ? "border-yellow-400 bg-yellow-400/5"
                        : "border-white/10 bg-[#0c0d10] hover:border-white/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                      className="accent-yellow-400 w-5 h-5"
                    />

                    <div className="w-11 h-11 rounded-lg bg-yellow-400/10 text-yellow-400 flex items-center justify-center">
                      {method.icon}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-bold">
                        {method.label}
                      </h3>
                      <p className="text-gray-500 text-sm mt-1">
                        {method.hint}
                      </p>
                    </div>

                    {paymentMethod === method.id && (
                      <CheckCircle className="text-yellow-400" size={22} />
                    )}
                  </label>
                ))}

              </div>
            </section>

          </div>

          {/* ORDER SUMMARY */}
          <aside className="bg-[#111215] border border-white/10 rounded-2xl p-6 md:p-7 lg:sticky lg:top-6">

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">
                Order Summary
              </h2>

              <ShoppingBag className="text-yellow-400" size={23} />
            </div>

            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">

              {items.map((item, i) => {
                const p = getProduct(item);
                const image = p.image || p.images?.[0];

                return (
                  <div
                    key={item._id || `${p._id}-${item.size}-${item.color}-${i}`}
                    className="flex gap-3 items-center border-b border-white/10 pb-4"
                  >
                    {image ? (
                      <img
                        src={image}
                        alt={p.name}
                        className="w-16 h-16 rounded-xl object-cover bg-[#202126]"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-[#202126] flex items-center justify-center">
                        <ShoppingBag className="text-gray-500" />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate">
                        {p.name}
                      </h3>

                      <p className="text-gray-500 text-xs mt-1">
                        {[item.size && `Size ${item.size}`, item.color]
                          .filter(Boolean)
                          .join(", ")}
                        {item.size || item.color ? " · " : ""}
                        Qty: {item.quantity || 1}
                      </p>

                      <p className="text-yellow-400 font-bold text-sm mt-2">
                        {formatPrice(
                          Number(p.price || 0) *
                            Number(item.quantity || 1)
                        )}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

            {/* PRICE DETAILS */}
            <div className="space-y-4 mt-6 pt-5 border-t border-white/10">

              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span className="text-white font-medium">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-green-400" : "text-white"}>
                  {shipping === 0 ? "FREE" : formatPrice(shipping)}
                </span>
              </div>

              {subtotal > 0 && subtotal < 5000 && (
                <p className="text-xs text-yellow-400">
                  Add {formatPrice(5000 - subtotal)} more for free shipping!
                </p>
              )}

              <div className="border-t border-white/10 pt-5 flex justify-between items-center">
                <span className="text-lg font-bold">
                  Total Amount
                </span>

                <span className="text-2xl font-black text-yellow-400">
                  {formatPrice(total)}
                </span>
              </div>

            </div>

            {/* SERVER ERROR */}
            {serverError && (
              <p
                role="alert"
                className="mt-5 bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-sm text-red-400"
              >
                {serverError}
              </p>
            )}

            {/* PLACE ORDER */}
            <button
              type="submit"
              disabled={submitting}
              className="mt-7 w-full bg-yellow-400 text-black py-4 rounded-xl font-black tracking-wide flex items-center justify-center gap-3 hover:bg-yellow-300 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                "PLACING ORDER..."
              ) : (
                <>
                  PLACE ORDER
                  <ShoppingBag size={20} />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 mt-5 text-gray-500 text-xs">
              <ShieldCheck size={17} className="text-green-400" />
              Your order information is protected.
            </div>

          </aside>

        </form>
      </div>
    </div>
  );
};

export default Checkout;
