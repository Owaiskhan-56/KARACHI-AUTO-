
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Award,
  Sparkles,
  Heart,
} from "lucide-react";

import api from "../services/api";
import Loader from "../Components/common/Loader";
import ProductGrid from "../components/product/ProductGrid";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load categories and featured products together
  useEffect(() => {
    const loadData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get("/categories"),
          api.get("/products?isFeatured=true&limit=8"),
        ]);

        setCategories(catRes.data.categories || []);
        setFeatured(prodRes.data.products || []);
      } catch (error) {
        toast.error("Could not load the home page data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="space-y-20 pb-12">

      {/* 1. Hero Banner */}

      <section className="relative min-h-[540px] overflow-hidden rounded-2xl bg-[#17110e]">

        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800"
          alt="Fashion collection"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#130d09] via-[#130d09]/80 to-transparent" />

        <div className="relative flex min-h-[540px] items-center px-6 py-16 md:px-16">

          <div className="max-w-2xl text-white">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4a853]/50 bg-black/30 px-4 py-2 text-sm text-[#e8c477]">
              <Sparkles size={16} />
              Sindhi Culture, Your Style
            </div>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Traditional
              <span className="block text-[#d4a853]">
                Sindhi Dresses
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-300 md:text-lg">
              Discover the beauty of Sindhi culture with
              our exclusive collection of Ajrak, Sindhi Topi,
              embroidered shalwar kameez and more.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/products?gender=Men"
                className="inline-flex items-center gap-3 rounded-md bg-[#d4a853] px-7 py-4 font-bold text-[#21170d] transition hover:bg-[#edc979]"
              >
                Shop Men
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/products?gender=Women"
                className="rounded-md border border-white/60 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-black"
              >
                Shop Women
              </Link>

            </div>

            <div className="mt-12 flex flex-wrap gap-10 border-t border-white/20 pt-7">

              <div>
                <h3 className="text-2xl font-bold text-[#d4a853]">
                  Premium
                </h3>
                <p className="mt-1 text-sm text-gray-300">
                  Quality Collection
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#d4a853]">
                  Authentic
                </h3>
                <p className="mt-1 text-sm text-gray-300">
                  Sindhi Culture
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#d4a853]">
                  Pakistan
                </h3>
                <p className="mt-1 text-sm text-gray-300">
                  Wide Delivery
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* 2. Categories */}

      {loading ? (
        <Loader />
      ) : (
        <>
          <section>

            <div className="mb-10 text-center">

              <p className="mb-3 text-sm font-bold uppercase tracking-[4px] text-[#b58a3b]">
                Find Your Style
              </p>

              <h2 className="text-3xl font-bold text-primary md:text-4xl">
                Shop By Category
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-gray-500">
                Explore our beautiful collection inspired by
                the rich heritage of Sindh.
              </p>

            </div>

            {categories.length === 0 ? (
              <p className="text-center text-gray-500">
                No categories yet.
              </p>
            ) : (

              <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">

                {categories.map((category) => (

                  <Link
                    key={category._id}
                    to={`/products?category=${category._id}`}
                    className="group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >

                    <div className="relative aspect-[4/5] overflow-hidden bg-[#eee5d5]">

                      {category.image?.url ? (
                        <img
                          src={category.image.url}
                          alt={category.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-6xl font-bold text-[#b58a3b]">
                          {category.name?.[0]}
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                      <div className="absolute bottom-0 flex w-full items-center justify-between p-4 text-white">

                        <h3 className="text-lg font-bold">
                          {category.name}
                        </h3>

                        <ArrowRight
                          size={20}
                          className="transition group-hover:translate-x-2"
                        />

                      </div>

                    </div>

                  </Link>

                ))}

              </div>

            )}

          </section>


          {/* 3. Traditional Collection Banner */}

          <section className="grid overflow-hidden rounded-2xl bg-[#21170f] md:grid-cols-2">

            <div className="flex flex-col justify-center px-8 py-12 text-white md:px-14">

              <p className="text-sm font-bold uppercase tracking-[3px] text-[#d4a853]">
                Special Collection
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
                The Beauty of
                <span className="block text-[#d4a853]">
                  Sindhi Tradition
                </span>
              </h2>

              <p className="mt-5 leading-7 text-gray-300">
                Bring home the timeless beauty of Sindhi
                craftsmanship. Discover elegant traditional
                clothing designed for every occasion.
              </p>

              <Link
                to="/products"
                className="mt-8 inline-flex w-fit items-center gap-3 rounded bg-[#d4a853] px-6 py-3 font-bold text-black transition hover:bg-[#edc979]"
              >
                Discover Collection
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="min-h-[300px]">

              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1000"
                alt="Traditional fashion"
                className="h-full w-full object-cover"
              />

            </div>

          </section>


          {/* 4. Featured Products */}

          <section>

            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">

              <div>

                <p className="mb-2 text-sm font-bold uppercase tracking-[3px] text-[#b58a3b]">
                  Handpicked For You
                </p>

                <h2 className="text-3xl font-bold text-primary md:text-4xl">
                  Featured Products
                </h2>

                <p className="mt-3 text-gray-500">
                  Explore our most loved traditional collections.
                </p>

              </div>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 font-semibold text-[#b58a3b] transition hover:gap-4"
              >
                View All
                <ArrowRight size={19} />
              </Link>

            </div>

            <ProductGrid products={featured} />

          </section>


          {/* 5. Why Choose Us */}

          <section className="rounded-2xl bg-[#f7f3ec] px-6 py-14 md:px-12">

            <div className="mb-12 text-center">

              <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#b58a3b]">
                Our Promise
              </p>

              <h2 className="text-3xl font-bold text-[#241a12] md:text-4xl">
                Why Choose Us?
              </h2>

              <p className="mt-3 text-gray-600">
                More than fashion, a celebration of our heritage.
              </p>

            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

              {[
                {
                  icon: <Award size={30} />,
                  title: "Authentic Sindhi Craft",
                  text: "Made by skilled artisans with traditional designs.",
                },
                {
                  icon: <Truck size={30} />,
                  title: "Cash on Delivery",
                  text: "Pay conveniently when your order arrives.",
                },
                {
                  icon: <ShieldCheck size={30} />,
                  title: "Secure Shopping",
                  text: "Enjoy a safe and easy shopping experience.",
                },
                {
                  icon: <Heart size={30} />,
                  title: "Made With Love",
                  text: "Every design celebrates Sindhi heritage.",
                },
              ].map((item) => (

                <div
                  key={item.title}
                  className="text-center"
                >

                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e9d9b9] text-[#99702e]">
                    {item.icon}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#241a12]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {item.text}
                  </p>

                </div>

              ))}

            </div>

          </section>


          {/* 6. Final Banner */}

          <section className="rounded-2xl bg-gradient-to-r from-[#2a1b10] to-[#68421e] px-6 py-16 text-center text-white md:py-20">

            <Sparkles
              size={34}
              className="mx-auto mb-5 text-[#e5bb70]"
            />

            <h2 className="text-3xl font-bold md:text-4xl">
              Wear Your Heritage With Pride
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-300">
              Explore timeless Sindhi fashion and find
              something special for your wardrobe.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#d4a853] px-8 py-4 font-bold text-black transition hover:bg-[#edc979]"
            >
              Start Shopping
              <ArrowRight size={19} />
            </Link>

          </section>

        </>
      )}

    </div>
  );
};

export default Home;
