import { Link } from "react-router-dom";
import {
  FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp,
  FaMapMarkerAlt, FaPhoneAlt, FaClock,
} from "react-icons/fa";

/* ---------- Edit these ---------- */
const PHONE = "+92 300 0000000";
const WHATSAPP = "923000000000"; // country code + number, no + or spaces
const ADDRESS = "Shahrah-e-Faisal, Karachi";
const HOURS = "Mon – Sat, 10am – 8pm";
const SOCIAL = [
  { label: "Facebook", icon: FaFacebookF, href: "https://facebook.com/" },
  { label: "Instagram", icon: FaInstagram, href: "https://instagram.com/" },
  { label: "YouTube", icon: FaYoutube, href: "https://youtube.com/" },
];

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

const COLUMNS = [
  {
    title: "Buy",
    links: [
      { to: "/products?category=cars", label: "All cars" },
      { to: "/products?category=cars&type=Sedan", label: "Sedans" },
      { to: "/products?category=cars&type=Hatchback", label: "Hatchbacks" },
      { to: "/products?category=cars&type=SUV", label: "SUVs" },
    ],
  },
  {
    title: "Sell and finance",
    links: [
      { to: "/sell", label: "Sell your car" },
      { to: "/finance", label: "Installments" },
      { to: "/trade-in", label: "Trade-in" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About us" },
      { to: "/contact", label: "Contact and directions" },
      { to: "/faq", label: "Questions" },
    ],
  },
];

const Footer = () => (
  <footer className="relative left-1/2 -ml-[50vw] w-screen bg-black text-white">
    <div className="mx-auto max-w-6xl px-4 pt-16">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
        {/* Brand and contact */}
        <div>
          <Link to="/" className={`text-2xl font-black ${FOCUS}`}>
            Karachi <span className="bg-gold px-2 text-black">Auto</span>
          </Link>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/70">
            Inspected cars with clean papers, sold by people you can visit.
          </p>

          <ul className="mt-6 space-y-3 text-[15px] text-white/80">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              {ADDRESS}
            </li>
            <li className="flex items-start gap-3">
              <FaClock className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              {HOURS}
            </li>
            <li className="flex items-start gap-3">
              <FaPhoneAlt className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={`hover:text-white ${FOCUS}`}>{PHONE}</a>
            </li>
          </ul>

          <a
            href={`https://wa.me/${WHATSAPP}`}
            className={`mt-6 inline-flex items-center gap-2 bg-gold px-5 py-3 text-sm font-bold text-black transition hover:brightness-110 ${FOCUS}`}
          >
            <FaWhatsapp aria-hidden="true" /> Chat on WhatsApp
          </a>
        </div>

        {/* Link columns */}
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold text-gold">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={`text-[15px] text-white/70 transition-colors hover:text-white ${FOCUS}`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 py-6 text-sm text-white/60 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Karachi Auto. Prices and availability change daily.</p>
        <ul className="flex gap-3">
          {SOCIAL.map(({ label, icon: Icon, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`grid h-9 w-9 place-items-center border border-white/20 text-white transition hover:border-gold hover:text-gold ${FOCUS}`}
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;
