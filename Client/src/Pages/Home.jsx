
import React from "react";

const cars = [
  {
    name: "Toyota Corolla Grande",
    year: 2022,
    price: "PKR 7,850,000",
    location: "Karachi",
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=900",
    km: "25,000 KM",
    transmission: "Automatic",
  },
  {
    name: "Honda Civic RS",
    year: 2023,
    price: "PKR 9,200,000",
    location: "Lahore",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900",
    km: "12,000 KM",
    transmission: "Automatic",
  },
  {
    name: "Suzuki Alto VXR",
    year: 2022,
    price: "PKR 2,450,000",
    location: "Karachi",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900",
    km: "30,000 KM",
    transmission: "Manual",
  },
];

const brands = ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "BMW"];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f8fa] text-gray-900">

      {/* NAVBAR */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-black tracking-tight">
            AUTO<span className="text-red-600">HUB.</span>
          </h1>

          <div className="hidden md:flex gap-9 font-semibold text-gray-600">
            <a href="/" className="text-red-600">Home</a>
            <a href="#cars" className="hover:text-red-600">Buy Cars</a>
            <a href="#brands" className="hover:text-red-600">Brands</a>
            <a href="#about" className="hover:text-red-600">About</a>
          </div>

          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold">
            + Sell Your Car
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-[580px] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800"
          alt="Luxury car"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative max-w-7xl mx-auto w-full px-6 py-24 text-white">
          <p className="text-red-400 font-bold tracking-[5px] mb-5">
            PAKISTAN'S AUTO MARKETPLACE
          </p>

          <h2 className="text-5xl md:text-7xl font-black max-w-3xl leading-tight">
            FIND YOUR
            <span className="text-red-500"> DREAM CAR.</span>
          </h2>

          <p className="text-gray-300 mt-6 text-lg max-w-xl">
            Discover premium cars, compare prices and find your
            perfect ride from thousands of listings.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#cars"
              className="bg-red-600 hover:bg-red-700 px-9 py-4 rounded-lg font-bold"
            >
              Explore Cars →
            </a>

            <a
              href="#brands"
              className="border border-white px-9 py-4 rounded-lg font-bold hover:bg-white hover:text-black"
            >
              Browse Brands
            </a>
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section className="max-w-6xl mx-auto px-6 -mt-10 relative z-10">
        <div className="bg-white shadow-xl rounded-2xl p-6 grid md:grid-cols-4 gap-4">
          <select className="border p-4 rounded-lg outline-none">
            <option>All Brands</option>
            {brands.map((brand) => (
              <option key={brand}>{brand}</option>
            ))}
          </select>

          <select className="border p-4 rounded-lg outline-none">
            <option>All Cities</option>
            <option>Karachi</option>
            <option>Lahore</option>
            <option>Islamabad</option>
          </select>

          <select className="border p-4 rounded-lg outline-none">
            <option>Price Range</option>
            <option>Under 30 Lacs</option>
            <option>30 - 60 Lacs</option>
            <option>60 Lacs - 1 Crore</option>
          </select>

          <button className="bg-red-600 text-white rounded-lg font-bold hover:bg-red-700">
            Search Cars
          </button>
        </div>
      </section>

      {/* BRANDS */}
      <section id="brands" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-red-600 font-bold tracking-widest">TOP BRANDS</p>
          <h2 className="text-4xl font-black mt-3">Explore By Brand</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {brands.map((brand) => (
            <div
              key={brand}
              className="bg-white rounded-xl p-8 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition"
            >
              <h3 className="text-xl font-black">{brand}</h3>
              <p className="text-gray-400 text-sm mt-2">Explore Cars →</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED CARS */}
      <section id="cars" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <p className="text-red-600 font-bold tracking-widest">
                HANDPICKED VEHICLES
              </p>
              <h2 className="text-4xl font-black mt-3">Featured Cars</h2>
            </div>

            <a href="#cars" className="hidden md:block text-red-600 font-bold">
              View All Cars →
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => (
              <div
                key={car.name}
                className="rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition"
              >
                <div className="h-60 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <p className="text-red-600 font-bold text-sm">
                    {car.year} MODEL
                  </p>

                  <h3 className="text-xl font-black mt-2">{car.name}</h3>

                  <p className="text-2xl font-black mt-4">{car.price}</p>

                  <div className="flex justify-between text-sm text-gray-500 mt-5 border-t pt-4">
                    <span>{car.km}</span>
                    <span>{car.transmission}</span>
                  </div>

                  <p className="text-gray-500 text-sm mt-4">
                    📍 {car.location}, Pakistan
                  </p>

                  <button className="w-full bg-gray-900 text-white py-3 rounded-lg mt-5 font-bold hover:bg-red-600 transition">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELL BANNER */}
      <section id="about" className="bg-[#151515] py-20 text-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <p className="text-red-500 font-bold tracking-widest">
              SELL YOUR VEHICLE
            </p>
            <h2 className="text-4xl md:text-5xl font-black mt-4">
              READY TO SELL YOUR CAR?
            </h2>
            <p className="text-gray-400 mt-4">
              List your car and connect with potential buyers across Pakistan.
            </p>
          </div>

          <button className="bg-red-600 px-10 py-4 rounded-lg font-bold hover:bg-red-700">
            Post Your Ad →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black text-white">
              AUTO<span className="text-red-600">HUB.</span>
            </h2>
            <p className="mt-3">Pakistan's trusted car marketplace.</p>
          </div>

          <div className="flex gap-6 flex-wrap">
            <a href="/" className="hover:text-white">Home</a>
            <a href="#cars" className="hover:text-white">Buy Cars</a>
            <a href="#brands" className="hover:text-white">Brands</a>
            <a href="#about" className="hover:text-white">Contact</a>
          </div>
        </div>

        <div className="text-center border-t border-gray-800 mt-8 pt-6 text-sm">
          © 2026 AUTOHUB. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
