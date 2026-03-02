import Link from "next/link";
import { contact, navigation, site } from "@/data/site-content";

export default function Footer() {
  const footerLinks = navigation.filter((item) => item.href !== "/");

  return (
    <footer className="footer-surface border-t border-black/10 text-white">
      <div className="container mx-auto px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link
              href="/"
              className="font-playfair text-2xl font-bold tracking-[0.14em] text-white"
            >
              {site.brand}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/72">
              Shahrisabz turizm va infratuzilma portali. Sayyohlar, investorlar va
              mahalliy aholi uchun yagona raqamli ma'lumot manbai.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
              Bo'limlar
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/82">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link className="transition-colors hover:text-gold" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
              Aloqa
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/82">
              <li>{contact.address}</li>
              {contact.phone.map((phone) => (
                <li key={phone}>
                  <a className="transition-colors hover:text-gold" href={`tel:${phone}`}>
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a
                  className="transition-colors hover:text-gold"
                  href={`mailto:${contact.email}`}
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-xs text-white/58">
          <p>
            {new Date().getFullYear()} {site.name}. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  );
}
