
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headphones,
  Star,
  Zap,
  Heart,
  Sparkles,
} from "lucide-react";

const categories = [
  {
    name: "Fashion",
    desc: "Discover your style",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Electronics",
    desc: "Technology & gadgets",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Shoes",
    desc: "Step into style",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Accessories",
    desc: "Complete your look",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85",
  },
];

const features = [
  {
    icon: <Truck size={30} />,
    title: "Fast Delivery",
    desc: "Get your orders delivered to your doorstep.",
  },
  {
    icon: <ShieldCheck size={30} />,
    title: "Secure Shopping",
    desc: "Shop confidently with secure checkout.",
  },
  {
    icon: <Headphones size={30} />,
    title: "24/7 Support",
    desc: "We're always here whenever you need us.",
  },
  {
    icon: <Heart size={30} />,
    title: "Quality Products",
    desc: "Discover products selected with care.",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-[#08090b] text-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative min-h-[650px] flex items-center">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #08090b 0%, rgba(8,9,11,.92) 38%, rgba(8,9,11,.45) 100%), url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-24">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 border border-yellow-400/40 bg-yellow-400/10 rounded-full px-5 py-2 mb-8">
              <Sparkles size={16} className="text-yellow-400" />
              <span className="text-yellow-400 text-xs font-bold tracking-[3px]">
                PREMIUM ONLINE SHOPPING
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-[1.05]">
              SHOP YOUR
              <br />
              <span className="text-yellow-400">DREAMS.</span>
              <br />
              LIVE BETTER.
            </h1>

            <p className="text-gray-300 text-base md:text-lg mt-8 max-w-lg leading-8">
              Discover premium products, amazing collections
              and exclusive deals. Everything you love,
              all in one shopping destination.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                to="/products"
                className="inline-flex items-center gap-3 bg-yellow-400 text-black px-8 py-4 rounded-lg font-black hover:bg-yellow-300 transition duration-300 hover:-translate-y-1"
              >
                SHOP NOW
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/products"
                className="inline-flex items-center gap-3 border border-white/40 text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-black transition duration-300"
              >
                EXPLORE COLLECTION
              </Link>

            </div>

            <div className="flex flex-wrap gap-10 mt-14">

              <div>
                <h3 className="text-3xl font-black text-yellow-400">
                  PREMIUM
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Shopping Experience
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-yellow-400">
                  QUALITY
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Products & Service
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FEATURES BAR */}
      <section className="border-y border-white/10 bg-[#101115]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-7 px-6 md:px-12 py-10">

          {features.map((item, index) => (
            <div key={index} className="flex items-center gap-4">

              <div className="text-yellow-400">
                {item.icon}
              </div>

              <div>
                <h3 className="font-bold text-sm md:text-base">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-xs mt-1">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-6 md:px-12 py-24 max-w-7xl mx-auto">

        <div className="flex flex-wrap justify-between items-end gap-5 mb-12">

          <div>
            <p className="text-yellow-400 font-bold tracking-[4px] text-sm">
              EXPLORE COLLECTIONS
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-4">
              SHOP BY <span className="text-yellow-400">CATEGORY</span>
            </h2>

            <p className="text-gray-400 mt-4">
              Find exactly what you're looking for.
            </p>
          </div>

          <Link
            to="/products"
            className="text-yellow-400 font-bold flex items-center gap-2 hover:gap-4 transition-all"
          >
            VIEW ALL <ArrowRight size={18} />
          </Link>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {categories.map((category, index) => (
            <Link
              to="/products"
              key={index}
              className="group relative h-[350px] rounded-2xl overflow-hidden"
            >

              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-7">

                <p className="text-yellow-400 text-xs font-bold tracking-widest">
                  COLLECTION 0{index + 1}
                </p>

                <h3 className="text-3xl font-black mt-2">
                  {category.name}
                </h3>

                <p className="text-gray-300 text-sm mt-2">
                  {category.desc}
                </p>

                <div className="mt-5 flex items-center gap-2 text-yellow-400 font-bold text-sm group-hover:gap-4 transition-all">
                  EXPLORE <ArrowRight size={17} />
                </div>

              </div>
            </Link>
          ))}

        </div>
      </section>

      {/* SPECIAL OFFER */}
      <section className="px-6 md:px-12 pb-24 max-w-7xl mx-auto">

        <div className="relative rounded-3xl overflow-hidden min-h-[420px] flex items-center">

          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1800&q=85"
            alt="Shopping collection"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/20" />

          <div className="relative z-10 p-8 md:p-16 max-w-2xl">

            <div className="flex items-center gap-2 text-yellow-400 font-bold tracking-widest text-sm">
              <Zap size={18} />
              EXCLUSIVE SHOPPING DEALS
            </div>

            <h2 className="text-4xl md:text-6xl font-black mt-6 leading-tight">
              UPGRADE YOUR
              <br />
              <span className="text-yellow-400">LIFESTYLE.</span>
            </h2>

            <p className="text-gray-300 mt-6 leading-7">
              Explore our latest products and discover
              something special for yourself.
            </p>

            <Link
              to="/products"
              className="inline-flex items-center gap-3 bg-yellow-400 text-black px-8 py-4 rounded-lg font-black mt-8 hover:bg-yellow-300 transition"
            >
              DISCOVER MORE <ArrowRight size={20} />
            </Link>

          </div>
        </div>
      </section>

      {/* WHY SHOP WITH US */}
      <section className="bg-[#111215] px-6 md:px-12 py-24">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <p className="text-yellow-400 font-bold tracking-[4px] text-sm">
              THE DIFFERENCE
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-4">
              WHY SHOP <span className="text-yellow-400">WITH US?</span>
            </h2>

            <p className="text-gray-400 mt-5 max-w-xl mx-auto">
              We make shopping simple, convenient and enjoyable
              with products and service you can trust.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {[
              {
                icon: <ShieldCheck size={38} />,
                title: "Secure Payments",
                desc: "A secure and convenient shopping experience.",
              },
              {
                icon: <Truck size={38} />,
                title: "Fast Shipping",
                desc: "Convenient delivery right to your doorstep.",
              },
              {
                icon: <Star size={38} />,
                title: "Premium Quality",
                desc: "Products selected with quality in mind.",
              },
              {
                icon: <Headphones size={38} />,
                title: "Best Support",
                desc: "Helpful customer support when you need it.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#191a1e] p-8 rounded-2xl border border-white/10 hover:border-yellow-400 hover:-translate-y-2 transition duration-300"
              >

                <div className="text-yellow-400 mb-6">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-7 text-sm">
                  {item.desc}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 md:px-12 py-24">

        <div className="max-w-5xl mx-auto text-center">

          <ShoppingBag
            size={48}
            className="text-yellow-400 mx-auto mb-7"
          />

          <p className="text-yellow-400 font-bold tracking-[4px] text-sm">
            YOUR SHOPPING JOURNEY STARTS HERE
          </p>

          <h2 className="text-4xl md:text-6xl font-black mt-5">
            FIND SOMETHING
            <br />
            <span className="text-yellow-400">YOU LOVE.</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-xl mx-auto leading-7">
            Explore our collection and discover products
            that make every day a little better.
          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-3 bg-yellow-400 text-black px-10 py-4 rounded-lg font-black mt-9 hover:bg-yellow-300 transition hover:-translate-y-1"
          >
            START SHOPPING
            <ArrowRight size={20} />
          </Link>

        </div>
      </section>

    </div>
  );
};

export default Home;
