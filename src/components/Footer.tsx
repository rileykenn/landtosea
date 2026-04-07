import Link from "next/link";
import Image from "next/image";
import { HiPhone, HiMail, HiLocationMarker } from "react-icons/hi";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const services = [
  "Construction Cleaning",
  "Commercial Cleaning",
  "Airbnb & Holiday Rentals",
  "Residential Cleaning",
];

export default function Footer() {
  return (
    <footer className="footer-gradient text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Land to Sea Cleaning Co"
                width={40}
                height={40}
                className="brightness-0 invert"
              />
              <span className="text-lg font-bold">
                Land To Sea Cleaning Co
              </span>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed">
              Professional cleaning services across the Illawarra region.
              Eco-friendly products, exceptional results.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-brand-400">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-navy-300 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-brand-400">
              Our Services
            </h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-navy-300 hover:text-white transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-brand-400">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:0410711251"
                  className="flex items-center gap-3 text-navy-300 hover:text-white transition-colors text-sm"
                >
                  <HiPhone className="text-brand-400 flex-shrink-0" />
                  0410 711 251
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@landtoseacleaning.com.au"
                  className="flex items-center gap-3 text-navy-300 hover:text-white transition-colors text-sm"
                >
                  <HiMail className="text-brand-400 flex-shrink-0" />
                  info@landtoseacleaning.com.au
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/Zzzni3j9r7S3e8wF7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-navy-300 hover:text-white transition-colors text-sm"
                >
                  <HiLocationMarker className="text-brand-400 flex-shrink-0" />
                  Kiama, NSW
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-navy-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-navy-400 text-sm">
            © {new Date().getFullYear()} Land to Sea Cleaning Co. All rights reserved.
          </p>
          <p className="text-navy-500 text-xs">
            Proudly serving the Illawarra region
          </p>
        </div>
      </div>
    </footer>
  );
}
