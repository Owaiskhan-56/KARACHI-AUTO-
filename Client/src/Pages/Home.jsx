import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaShieldAlt, FaCheckCircle, FaExchangeAlt, FaHeadset, FaHeart } from "react-icons/fa";

/* ---------- Edit these ---------- */
// Paste a direct image link (must end in .jpg / .png / .webp, or be an images.unsplash.com link).
// Or use the image your old Hero used: import hero from "../assets/your-old-hero.jpg"  then  const HERO_IMG = hero;
const HERO_IMG = "https://PASTE-YOUR-CAR-IMAGE-LINK-HERE.jpg";
const PHONE = "+92 300 0000000";

// Makes a section stretch edge to edge even when the page layout has a max-width container
const BLEED = "relative left-1/2 -ml-[50vw] w-screen";

// Sample data: replace with your real cars (API or Data file)
const FEATURED = [
  { id: 1, name: "Toyota Corolla Altis", year: 2022, km: "18,000 km", price: "62 lac", image: "" },
  { id: 2, name: "Honda Civic Oriel", year: 2021, km: "27,500 km", price: "58 lac", image: "" },
  { id: 3, name: "KIA Sportage Alpha", year: 2023, km: "9,200 km", price: "74 lac", image: "" },
  { id: 4, name: "Suzuki Swift DLX", year: 2022, km: "21,000 km", price: "33 lac", image: "" },
];

const BRANDS = ["Toyota", "Suzuki", "Honda", "Hyundai", "KIA", "MG", "Changan"];
const TYPES = ["Sedan", "Hatchback", "SUV", "Crossover", "Pickup"];

const WHY = [
  { icon: FaCheckCircle, title: "Inspected before listing", text: "Every car gets a full check, and you can see the report." },
  { icon: FaShieldAlt, title: "Clean papers", text: "We verify the registration and ownership documents for you." },
  { icon: FaExchangeAlt, title: "Easy trade-in", text: "Bring your old car and we will value it on the spot." },
  { icon: FaHeadset, title: "Help after you buy", text: "Transfer, insurance and service questions answered by our team." },
];

/* ---------- Sections ---------- */
function Hero() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section className={`${BLEED} isolate overflow-hidden bg-black`}>
      {/* Car image on the right side */}
      {HERO_IMG && imgOk && (
        <>
          <img
            src={HERO_IMG}
            alt="Car at the Karachi Auto showroom"
            referrerPolicy="no-referrer"
            onError={() => setImgOk(false)}
            className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover opacity-40 lg:w-[62%] lg:opacity-100"
          />
          {/* fade the image into the black on its left edge, and darken the bottom */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/70 to-transparent lg:via-black/40" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-black to-transparent" />
        </>
      )}

      <div className="mx-auto max-w-6xl px-4 py-24 sm:py-32 lg:min-h-[560px]">
        <p className="text-sm font-medium tracking-wide text-gold">Karachi's car showroom</p>
        <h1 className="mt-4 text-5xl font-black leading-[1.05] text-white sm:text-7xl">
          DRIVE YOUR
          <span className="block text-gold">DREAM.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/80">
          Hand-picked, inspected cars with clean papers. Find yours, book a test drive, and drive home.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/products?category=cars"
            className="inline-flex items-center gap-3 bg-gold px-7 py-4 text-sm font-bold uppercase tracking-wide text-black transition hover:brightness-110"
          >
            Explore cars <FaArrowRight className="text-xs" aria-hidden="true" />
          </Link>
          <Link
            to="/sell"
            className="inline-flex items-center gap-3 border border-white/70 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-black"
          >
            Sell your car
          </Link>
        </div>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <section className={`${BLEED} border-b border-black/10 bg-white`}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-5">
        <span className="text-sm font-semibold text-black">Shop by brand</span>
        {BRANDS.map((b) => (
          <Link
            key={b}
            to={`/products?category=cars&brand=${encodeURIComponent(b)}`}
            className="text-[15px] text-black/60 transition-colors hover:text-black"
          >
            {b}
          </Link>
        ))}
      </div>
    </section>
  );
}

function CarCard({ car }) {
  return (
    <article className="group overflow-hidden bg-white shadow-sm ring-1 ring-black/10 transition hover:shadow-xl">
      <div className="relative aspect-[4/3] bg-gradient-to-br from-neutral-800 to-black">
        {car.image && <img src={car.image} alt={car.name} className="h-full w-full object-cover" loading="lazy" />}
        <button
          type="button"
          aria-label={`Save ${car.name}`}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white transition hover:bg-gold hover:text-black"
        >
          <FaHeart />
        </button>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-black">{car.name}</h3>
        <p className="mt-1 text-sm text-black/60">
          {car.year} · {car.km}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-extrabold text-black">PKR {car.price}</p>
          <Link
            to={`/products/${car.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-black underline decoration-gold decoration-2 underline-offset-4"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

function Featured() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-black sm:text-4xl">Just arrived</h2>
          <p className="mt-2 text-black/60">Fresh in the showroom this week.</p>
        </div>
        <Link
          to="/products?category=cars"
          className="hidden items-center gap-2 text-sm font-semibold text-black sm:inline-flex"
        >
          See all cars <FaArrowRight className="text-xs" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}

function BodyTypes() {
  return (
    <section className={`${BLEED} bg-black py-20`}>
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-black text-white sm:text-4xl">Pick your type</h2>
        <p className="mt-2 text-white/60">Start with the shape that fits your life.</p>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TYPES.map((t) => (
            <Link
              key={t}
              to={`/products?category=cars&type=${t}`}
              className="group flex h-32 items-end justify-between border border-white/15 p-4 text-white transition hover:border-gold hover:bg-white/5"
            >
              <span className="text-lg font-bold">{t}</span>
              <FaArrowRight className="text-sm text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-black text-black sm:text-4xl">Why buy from Karachi Auto</h2>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {WHY.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <span className="grid h-11 w-11 place-items-center bg-black text-gold">
              <Icon aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-black">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-black/65">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className={`${BLEED} bg-gold`}>
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-black text-black">Want to see a car in person?</h2>
          <p className="mt-2 text-black/75">Open Mon – Sat, 10am – 8pm. Call ahead and we will have it ready.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="bg-black px-6 py-3 text-sm font-bold text-white transition hover:bg-neutral-800"
          >
            Call {PHONE}
          </a>
          <Link
            to="/contact"
            className="border border-black px-6 py-3 text-sm font-bold text-black transition hover:bg-black hover:text-white"
          >
            Get directions
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */
const Home = () => (
  <>
    <Hero />
    <Brands />
    <Featured />
    <BodyTypes />
    <Why />
    <Visit />
  </>
);

export default Home;
