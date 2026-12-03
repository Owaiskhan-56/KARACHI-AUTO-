import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowRight, FaShieldAlt, FaCheckCircle, FaExchangeAlt, FaHeadset,
  FaHeart, FaRegHeart, FaCarSide, FaWhatsapp,
} from "react-icons/fa";

/* ---------- Edit these ---------- */
const HERO_IMG = "https://PASTE-YOUR-CAR-IMAGE-LINK-HERE.jpg";
const PHONE = "+92 300 0000000";
const WHATSAPP = "923000000000"; // country code + number, no + or spaces
const FINANCE_RATE = 18; // yearly markup % used by the installment estimate (change to your bank's rate)

// Stretches a section edge to edge. The wrapper in <Home> clips the sideways scroll that w-screen can cause.
const BLEED = "relative left-1/2 -ml-[50vw] w-screen";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

// Sample data: price is in lakh (number). Replace with your real cars.
const FEATURED = [
  { id: 1, name: "Toyota Corolla Altis", year: 2022, km: "18,000 km", lakh: 62, image: "" },
  { id: 2, name: "Honda Civic Oriel", year: 2021, km: "27,500 km", lakh: 58, image: "" },
  { id: 3, name: "KIA Sportage Alpha", year: 2023, km: "9,200 km", lakh: 74, image: "" },
  { id: 4, name: "Suzuki Swift DLX", year: 2022, km: "21,000 km", lakh: 33, image: "" },
];

const BRANDS = ["Toyota", "Suzuki", "Honda", "Hyundai", "KIA", "MG", "Changan"];
const TYPES = ["Sedan", "Hatchback", "SUV", "Crossover", "Pickup"];
const BUDGETS = [30, 50, 70, 100]; // lakh

const STATS = [
  { value: "150", label: "point inspection on every car" },
  { value: "100%", label: "papers verified before listing" },
  { value: "7 days", label: "to return if the report was wrong" },
];

const WHY = [
  { icon: FaCheckCircle, title: "Inspected before listing", text: "Every car gets a full check, and you can see the report." },
  { icon: FaShieldAlt, title: "Clean papers", text: "We verify the registration and ownership documents for you." },
  { icon: FaExchangeAlt, title: "Easy trade-in", text: "Bring your old car and we will value it on the spot." },
  { icon: FaHeadset, title: "Help after you buy", text: "Transfer, insurance and service questions answered by our team." },
];

const pkr = (n) => "PKR " + Math.round(n).toLocaleString("en-PK");

/* ---------- Sections ---------- */
function Finder() {
  const navigate = useNavigate();
  const [f, setF] = useState({ brand: "", type: "", budget: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const q = new URLSearchParams({ category: "cars" });
    if (f.brand) q.set("brand", f.brand);
    if (f.type) q.set("type", f.type);
    if (f.budget) q.set("maxPrice", f.budget); // in lakh
    navigate(`/products?${q}`);
  };

  const field = `w-full border border-white/20 bg-black/60 px-3 py-3 text-sm text-white ${FOCUS}`;
  return (
    <form onSubmit={submit} className="mt-12 grid max-w-3xl gap-3 border border-white/15 bg-black/50 p-4 backdrop-blur sm:grid-cols-4">
      <label className="text-xs text-white/60">Brand
        <select value={f.brand} onChange={set("brand")} className={`${field} mt-1`}>
          <option value="">Any brand</option>
          {BRANDS.map((b) => <option key={b}>{b}</option>)}
        </select>
      </label>
      <label className="text-xs text-white/60">Body type
        <select value={f.type} onChange={set("type")} className={`${field} mt-1`}>
          <option value="">Any type</option>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="text-xs text-white/60">Budget
        <select value={f.budget} onChange={set("budget")} className={`${field} mt-1`}>
          <option value="">Any budget</option>
          {BUDGETS.map((b) => <option key={b} value={b}>Up to {b} lakh</option>)}
        </select>
      </label>
      <button type="submit" className={`self-end bg-gold px-4 py-3 text-sm font-bold uppercase tracking-wide text-black hover:brightness-110 ${FOCUS}`}>
        Search cars
      </button>
    </form>
  );
}

function Hero() {
  const [imgOk, setImgOk] = useState(true);
  return (
    <section className={`${BLEED} isolate overflow-hidden bg-black`}>
      {HERO_IMG && imgOk && (
        <>
          <img
            src={HERO_IMG}
            alt="Car at the Karachi Auto showroom"
            referrerPolicy="no-referrer"
            onError={() => setImgOk(false)}
            className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover opacity-40 lg:w-[62%] lg:opacity-100"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/70 to-transparent lg:via-black/40" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-black to-transparent" />
        </>
      )}
      <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28 lg:min-h-[600px]">
        <p className="text-sm font-medium tracking-wide text-gold">Karachi’s car showroom</p>
        <h1 className="mt-4 text-5xl font-black leading-[1.05] text-white sm:text-7xl">
          DRIVE YOUR
          <span className="block text-gold">DREAM.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/80">
          Hand-picked, inspected cars with clean papers. Find yours, book a test drive, and drive home.
        </p>
        <Finder />
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/products?category=cars" className={`inline-flex items-center gap-3 bg-gold px-7 py-4 text-sm font-bold uppercase tracking-wide text-black transition hover:brightness-110 ${FOCUS}`}>
            Explore all cars <FaArrowRight className="text-xs" aria-hidden="true" />
          </Link>
          <Link to="/sell" className={`inline-flex items-center gap-3 border border-white/70 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-black ${FOCUS}`}>
            Sell your car
          </Link>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className={`${BLEED} bg-neutral-950`}>
      <dl className="mx-auto grid max-w-6xl gap-px px-4 sm:grid-cols-3">
        {STATS.map((s) => (
          <div key={s.label} className="flex items-baseline gap-3 py-6">
            <dt className="text-3xl font-black text-gold">{s.value}</dt>
            <dd className="text-sm text-white/70">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Brands() {
  return (
    <section className={`${BLEED} border-b border-black/10 bg-white`}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-5">
        <span className="text-sm font-semibold text-black">Shop by brand</span>
        {BRANDS.map((b) => (
          <Link key={b} to={`/products?category=cars&brand=${encodeURIComponent(b)}`} className={`text-[15px] text-black/60 transition-colors hover:text-black ${FOCUS}`}>
            {b}
          </Link>
        ))}
      </div>
    </section>
  );
}

function CarCard({ car, saved, onSave }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <article className="group overflow-hidden bg-white shadow-sm ring-1 ring-black/10 transition hover:shadow-xl">
      <div className="relative grid aspect-[4/3] place-items-center bg-gradient-to-br from-neutral-800 to-black">
        {car.image && imgOk ? (
          <img src={car.image} alt={car.name} onError={() => setImgOk(false)} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        ) : (
          <FaCarSide className="text-6xl text-white/20" aria-hidden="true" />
        )}
        <button
          type="button"
          onClick={() => onSave(car.id)}
          aria-pressed={saved}
          aria-label={`${saved ? "Remove" : "Save"} ${car.name}`}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full transition ${saved ? "bg-gold text-black" : "bg-black/60 text-white hover:bg-gold hover:text-black"} ${FOCUS}`}
        >
          {saved ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-black">{car.name}</h3>
        <p className="mt-1 text-sm text-black/60">{car.year} · {car.km}</p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-extrabold text-black">PKR {car.lakh} lac</p>
          <Link to={`/products/${car.id}`} className={`text-sm font-semibold text-black underline decoration-gold decoration-2 underline-offset-4 ${FOCUS}`}>
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

function Featured() {
  const [saved, setSaved] = useState([]);
  const toggle = (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-black sm:text-4xl">Just arrived</h2>
          <p className="mt-2 text-black/60">Fresh in the showroom this week.{saved.length > 0 && ` You saved ${saved.length}.`}</p>
        </div>
        <Link to="/products?category=cars" className={`hidden items-center gap-2 text-sm font-semibold text-black sm:inline-flex ${FOCUS}`}>
          See all cars <FaArrowRight className="text-xs" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED.map((car) => <CarCard key={car.id} car={car} saved={saved.includes(car.id)} onSave={toggle} />)}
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
            <Link key={t} to={`/products?category=cars&type=${t}`} className={`group flex h-32 items-end justify-between border border-white/15 p-4 text-white transition hover:border-gold hover:bg-white/5 ${FOCUS}`}>
              <span className="text-lg font-bold">{t}</span>
              <FaArrowRight className="text-sm text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Installments() {
  const [price, setPrice] = useState(60); // lakh
  const [down, setDown] = useState(30); // %
  const [years, setYears] = useState(3);

  const loan = price * 100000 * (1 - down / 100);
  const r = FINANCE_RATE / 100 / 12;
  const n = years * 12;
  const monthly = loan > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : 0;

  const input = `mt-1 w-full border border-black/20 bg-white px-3 py-3 text-black ${FOCUS}`;
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-black text-black sm:text-4xl">Check your monthly installment</h2>
          <p className="mt-2 max-w-md text-black/60">A quick estimate before you visit. The final amount depends on the bank.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <label className="text-sm font-semibold text-black">Car price (lakh)
              <input type="number" min="5" max="500" value={price} onChange={(e) => setPrice(Math.max(0, +e.target.value))} className={input} />
            </label>
            <label className="text-sm font-semibold text-black">Down payment: {down}%
              <input type="range" min="10" max="70" step="5" value={down} onChange={(e) => setDown(+e.target.value)} className="mt-4 w-full accent-black" />
            </label>
            <label className="text-sm font-semibold text-black">Years
              <select value={years} onChange={(e) => setYears(+e.target.value)} className={input}>
                {[1, 2, 3, 4, 5, 7].map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </label>
          </div>
        </div>
        <div className="bg-black p-8 text-white" aria-live="polite">
          <p className="text-sm text-white/60">Estimated monthly payment</p>
          <p className="mt-2 text-4xl font-black text-gold sm:text-5xl">{pkr(monthly)}</p>
          <p className="mt-4 text-sm text-white/70">
            Down payment {pkr(price * 100000 * (down / 100))}. Loan {pkr(loan)} over {years} {years === 1 ? "year" : "years"} at {FINANCE_RATE}% a year.
          </p>
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <h2 className="text-3xl font-black text-black sm:text-4xl">Why buy from Karachi Auto</h2>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {WHY.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <span className="grid h-11 w-11 place-items-center bg-black text-gold"><Icon aria-hidden="true" /></span>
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
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={`bg-black px-6 py-3 text-sm font-bold text-white transition hover:bg-neutral-800 ${FOCUS}`}>
            Call {PHONE}
          </a>
          <a href={`https://wa.me/${WHATSAPP}`} className={`inline-flex items-center gap-2 border border-black px-6 py-3 text-sm font-bold text-black transition hover:bg-black hover:text-white ${FOCUS}`}>
            <FaWhatsapp aria-hidden="true" /> WhatsApp
          </a>
          <Link to="/contact" className={`border border-black px-6 py-3 text-sm font-bold text-black transition hover:bg-black hover:text-white ${FOCUS}`}>
            Get directions
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */
const Home = () => (
  <div className="overflow-x-clip">
    <Hero />
    <Stats />
    <Brands />
    <Featured />
    <BodyTypes />
    <Installments />
    <Why />
    <Visit />
  </div>
);

export default Home;
