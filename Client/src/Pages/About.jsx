
import React from "react";
import {
  ShoppingBag,
  ShieldCheck,
  Award,
  Users,
  Target,
  Heart,
  ArrowRight,
  MapPin,
  CheckCircle,
  Truck,
  Headphones,
  Star,
} from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-[#08090b] text-white">

      {/* HERO SECTION */}
      <section className="relative min-h-[480px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #08090b 5%, rgba(8,9,11,.85) 55%, rgba(8,9,11,.3)), url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=85')",
          }}
        />

        <div className="relative z-10 px-6 md:px-16 py-24">
          <p className="text-yellow-400 font-bold tracking-[5px] mb-5">
            ABOUT OUR STORE
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            SHOP SMART.
            <br />
            LIVE <span className="text-yellow-400">BETTER.</span>
          </h1>

          <p className="text-gray-300 max-w-xl mt-7 text-lg leading-8">
            Discover a world of quality products, amazing deals
            and an effortless shopping experience. Everything
            you need, all in one place.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="px-6 md:px-16 py-24">
        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>
            <p className="text-yellow-400 font-bold tracking-widest">
              WHO WE ARE
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-4 leading-tight">
              Welcome To
              <br />
              <span className="text-yellow-400">OUR STORE</span>
            </h2>

            <p className="text-gray-400 mt-7 leading-8">
              We believe shopping should be simple, exciting
              and convenient. Our online store brings together
              carefully selected products to make your everyday
              life better.
            </p>

            <p className="text-gray-400 mt-5 leading-8">
              From everyday essentials to premium products,
              we focus on quality, value and customer
              satisfaction with every order.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Premium quality products",
                "Affordable and competitive prices",
                "Secure shopping experience",
                "Customer-focused service",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-yellow-400" size={20} />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1100&q=85"
              alt="Online shopping"
              className="rounded-2xl w-full h-[430px] object-cover"
            />

            <div className="absolute -bottom-6 -left-4 md:-left-6 bg-yellow-400 text-black p-7 rounded-xl">
              <h3 className="text-4xl font-black">100%</h3>
              <p className="font-bold tracking-widest">CUSTOMER FOCUS</p>
            </div>
          </div>

        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#111215] px-6 md:px-16 py-24">
        <div className="text-center mb-14">
          <p className="text-yellow-400 tracking-widest font-bold">
            OUR PURPOSE
          </p>
          <h2 className="text-4xl font-black mt-3">
            Mission & <span className="text-yellow-400">Vision</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-[#191a1e] p-10 rounded-2xl border border-white/10 hover:border-yellow-400 transition">
            <Target size={45} className="text-yellow-400 mb-6" />
            <h3 className="text-2xl font-bold mb-5">Our Mission</h3>
            <p className="text-gray-400 leading-8">
              To make online shopping easier and more accessible
              by offering quality products, competitive prices
              and a smooth shopping experience for everyone.
            </p>
          </div>

          <div className="bg-[#191a1e] p-10 rounded-2xl border border-white/10 hover:border-yellow-400 transition">
            <Award size={45} className="text-yellow-400 mb-6" />
            <h3 className="text-2xl font-bold mb-5">Our Vision</h3>
            <p className="text-gray-400 leading-8">
              To become a trusted online shopping destination
              by delivering excellent products, dependable
              service and customer satisfaction.
            </p>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 md:px-16 py-24">
        <div className="text-center mb-14">
          <p className="text-yellow-400 font-bold tracking-widest">
            THE DIFFERENCE
          </p>
          <h2 className="text-4xl font-black mt-3">
            Why Choose <span className="text-yellow-400">Us?</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {[
            {
              icon: <ShieldCheck size={38} />,
              title: "Secure Shopping",
              desc: "Shop confidently with a focus on a safe shopping experience.",
            },
            {
              icon: <ShoppingBag size={38} />,
              title: "Quality Products",
              desc: "Explore products selected with quality and value in mind.",
            },
            {
              icon: <Truck size={38} />,
              title: "Fast Delivery",
              desc: "Convenient delivery options for your shopping needs.",
            },
            {
              icon: <Headphones size={38} />,
              title: "Customer Support",
              desc: "We're here to help make your shopping experience better.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#141519] p-8 rounded-2xl text-center border border-white/10 hover:border-yellow-400 transition duration-300 hover:-translate-y-2"
            >
              <div className="text-yellow-400 flex justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-400 leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOMER EXPERIENCE */}
      <section className="bg-[#111215] py-20 px-6 md:px-16">
        <div className="grid md:grid-cols-3 gap-10 text-center">

          <div>
            <Star size={38} className="text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl font-black">Quality First</h3>
            <p className="text-gray-400 mt-3">
              Products that bring value to your everyday life.
            </p>
          </div>

          <div>
            <Heart size={38} className="text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl font-black">Made For You</h3>
            <p className="text-gray-400 mt-3">
              A shopping experience designed around customers.
            </p>
          </div>

          <div>
            <Users size={38} className="text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl font-black">Customer First</h3>
            <p className="text-gray-400 mt-3">
              Your satisfaction is at the heart of everything.
            </p>
          </div>

        </div>
      </section>

      {/* LOCATION */}
      <section className="py-16 px-6 text-center">
        <MapPin size={42} className="text-yellow-400 mx-auto mb-5" />

        <h2 className="text-3xl font-black">
          Proudly Based In <span className="text-yellow-400">Pakistan</span>
        </h2>

        <p className="text-gray-400 mt-4">
          Karachi, Sindh, Pakistan
        </p>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-16 py-20">
        <div className="bg-yellow-400 text-black rounded-3xl p-10 md:p-16 text-center">
          <h2 className="text-4xl md:text-5xl font-black">
            READY TO START SHOPPING?
          </h2>

          <p className="mt-5 text-black/70">
            Discover amazing products and find something you love.
          </p>

          <a
            href="/products"
            className="inline-flex items-center gap-3 bg-black text-yellow-400 px-8 py-4 rounded-lg font-bold mt-8 hover:bg-gray-900 transition"
          >
            Explore Products <ArrowRight size={20} />
          </a>
        </div>
      </section>

    </div>
  );
};

export default About;
