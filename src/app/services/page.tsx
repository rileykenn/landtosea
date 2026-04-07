"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";

const services = [
  {
    num: "01",
    title: "Residential Cleaning",
    description:
      "Our residential cleaning services focus on providing thorough cleanings, tailored to your schedule, using eco-friendly products for a sparkling, healthy home. Whether you need a regular weekly clean or a one-off deep clean, our team delivers consistent, reliable results that keep your home looking its best.",
    image: "/images/residential-cleaning.png",
    features: [
      "Regular weekly and fortnightly cleans",
      "Deep cleaning for kitchens and bathrooms",
      "Eco-friendly, non-toxic products",
      "Flexible scheduling around your routine",
    ],
  },
  {
    num: "02",
    title: "Commercial Cleaning",
    description:
      "We specialise in commercial cleaning solutions that cater to businesses of all sizes, ensuring a hygienic workplace that fosters productivity and well-being for employees and clients. Our team understands the importance of presentation in a corporate environment and delivers spotless results every time.",
    image: "/images/corporate-office.png",
    features: [
      "Office and corporate suite cleaning",
      "Reception and common area maintenance",
      "After-hours and weekend availability",
      "OH&S compliant procedures",
    ],
  },
  {
    num: "03",
    title: "New Build Construction Cleaning",
    description:
      "Our new build construction cleaning services guarantee that your new space is spotless and welcoming. We handle the tough post-construction mess — removing dust, paint residue, adhesive marks, and construction debris — so the property is ready for handover or move-in day.",
    image: "/images/construction-cleaning.png",
    features: [
      "Post-construction dust and debris removal",
      "Window and glass cleaning",
      "Floor polishing and tile grouting",
      "Builder-ready handover standards",
    ],
  },
  {
    num: "04",
    title: "Airbnb & Holiday Rental Turnovers",
    description:
      "Our Airbnb and holiday rental turnover service keeps your property guest-ready at all times. We provide fast, thorough cleans between bookings — fresh linens, spotless bathrooms, immaculate kitchens — ensuring five-star reviews and repeat bookings for your short-term rental.",
    image: "/images/airbnb-property.png",
    features: [
      "Same-day turnover cleans",
      "Linen changes and bed making",
      "Kitchen and bathroom deep clean",
      "Restocking essentials on request",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Our Services"
        title="Comprehensive Cleaning Solutions Tailored for You"
        subtitle="From construction sites to corporate offices, holiday rentals to family homes"
        image="/images/team-working.png"
      />

      {/* ===== SERVICES ===== */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl space-y-32">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-brand-500 font-bold text-sm bg-brand-50 px-3 py-1 rounded-full">
                    {service.num}
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-navy-800 mb-4">
                  {service.title}
                </h2>
                <p className="text-navy-400 leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-navy-500 text-sm"
                    >
                      <svg
                        className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-primary">
                  Get a Quote <HiArrowRight />
                </Link>
              </div>

              <div
                className={`${
                  i % 2 === 1 ? "lg:order-1" : ""
                } rounded-2xl overflow-hidden shadow-xl`}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={450}
                  className="object-cover w-full h-[400px]"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
