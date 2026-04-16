"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowRight, HiCheckCircle, HiStar } from "react-icons/hi";
import {
  HiOutlineBuildingOffice2,
  HiOutlineHome,
  HiOutlineWrenchScrewdriver,
  HiOutlineSparkles,
} from "react-icons/hi2";
import AnimatedCounter from "@/components/AnimatedCounter";
import CTABanner from "@/components/CTABanner";

const services = [
  {
    icon: HiOutlineWrenchScrewdriver,
    title: "Construction Cleaning",
    description:
      "Comprehensive post-construction cleaning for new builds. We remove dust, debris, and residue so your property is move-in ready.",
    image: "/images/construction-cleaning.png",
    num: "01",
  },
  {
    icon: HiOutlineBuildingOffice2,
    title: "Commercial Cleaning",
    description:
      "Immaculate cleaning services for offices and corporate spaces to enhance your business environment and impress clients.",
    image: "/images/corporate-office.png",
    num: "02",
  },
  {
    icon: HiOutlineSparkles,
    title: "Airbnb & Holiday Rentals",
    description:
      "Fast, reliable turnover cleaning for short-term rentals. Pristine spaces that earn five-star guest reviews, every time.",
    image: "/images/airbnb-property.png",
    num: "03",
  },
  {
    icon: HiOutlineHome,
    title: "Residential Cleaning",
    description:
      "Expert cleaning for your home, ensuring a fresh and healthy living environment for you and your family.",
    image: "/images/residential-cleaning.png",
    num: "04",
  },
];

const values = [
  {
    title: "Eco-Friendly",
    description:
      "We use sustainable products that are safe for both you and the environment.",
  },
  {
    title: "Attention to Detail",
    description:
      "Our skilled team ensures every nook and cranny is impeccably cleaned.",
  },
  {
    title: "Flexible Scheduling",
    description:
      "We offer tailored cleaning solutions to fit your busy lifestyle.",
  },
];

const testimonials = [
  {
    quote:
      "Land to Sea Cleaning transformed my home into a spotless sanctuary. Their attention to detail is unmatched, and their eco friendly products give me peace of mind. Highly recommend!",
    name: "Michael Anderson",
    role: "Residential Client",
  },
  {
    quote:
      "The professionalism and reliability of Land to Sea Cleaning's team are impressive. They worked around my schedule and left my office sparkling clean. Truly a five-star service.",
    name: "James Carter",
    role: "Business Owner",
  },
  {
    quote:
      "I trust Land to Sea Cleaning for all my cleaning needs. They are thorough, friendly, and always make my space feel welcoming. A breath of fresh air!",
    name: "Emily Johnson",
    role: "Property Manager",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

const stagger = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden">
        <Image
          src="/images/hero-coastal.png"
          alt="Illawarra coastline aerial view"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="section-label text-brand-300 mb-4"
              >
                Spotless Spaces
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                Exceptional Cleaning Services In Illawarra
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-white/80 max-w-lg leading-relaxed"
              >
                Experience a pristine environment with our reliable cleaning
                solutions. From construction sites to corporate offices,
                Airbnb turnovers to your family home.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link href="/contact" className="btn-primary">
                  Get Started
                  <HiArrowRight />
                </Link>
                <Link href="/services" className="btn-outline border-white text-white hover:bg-white hover:text-brand-600">
                  Our Services
                </Link>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/construction-cleaning.png"
                  alt="Professional cleaning team at work"
                  width={600}
                  height={450}
                  className="object-cover w-full h-[450px]"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <div className="flex items-center gap-2 text-white">
                    <HiStar className="text-yellow-400" />
                    <span className="font-semibold">5.0</span>
                    <span className="text-white/70">• Trusted since 2020</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-white py-16 border-b border-surface-alt">
        <div className="mx-auto max-w-5xl px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={5} suffix="+" label="Years Experience" />
          <AnimatedCounter end={500} suffix="+" label="Happy Clients" />
          <AnimatedCounter end={1200} suffix="+" label="Projects Completed" />
          <AnimatedCounter end={100} suffix="%" label="Satisfaction Rate" />
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="bg-surface py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="section-label mb-3">Our Services</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800">
              Comprehensive Residential and
              <br className="hidden sm:block" /> Commercial Cleaning Solutions
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="service-card group"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute top-4 left-4 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {service.num}
                  </div>
                </div>
                <div className="p-6">
                  <service.icon className="text-brand-500 text-2xl mb-3" />
                  <h3 className="font-bold text-lg text-navy-800 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-navy-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-brand-500 font-semibold text-sm mt-4 hover:gap-2 transition-all"
                  >
                    Read More <HiArrowRight />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <p className="section-label mb-3">About Us</p>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-6">
                Meet Haley — The Heart Behind Land to Sea Cleaning Co
              </h2>
              <p className="text-navy-400 leading-relaxed mb-4">
                Proud mum of three, former makeup artist turned cleaning business
                owner. With a background in HR and operational training, Haley
                built Land to Sea Cleaning Co around what matters most — family,
                flexibility, and delivering high standards.
              </p>
              <p className="text-navy-400 leading-relaxed mb-8">
                We genuinely care — not just about cleaning, but about how your
                space feels when we leave. Every single time.
              </p>
              <Link href="/about" className="btn-primary">
                Read More
                <HiArrowRight />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/team-working.png"
                  alt="Our cleaning team at work"
                  width={600}
                  height={450}
                  className="object-cover w-full h-[400px]"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-500 text-white p-6 rounded-2xl shadow-lg hidden md:block">
                <div className="text-3xl font-bold">5+</div>
                <div className="text-sm text-white/80">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== TRANSFORM CTA ===== */}
      <section className="relative py-24 px-6 overflow-hidden">
        <Image
          src="/images/airbnb-property.png"
          alt="Clean space"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-800/80" />
        <motion.div
          {...fadeInUp}
          className="relative z-10 mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Transform Your Space Today!
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Join countless satisfied clients and discover the Land to Sea
            Cleaning difference.
          </p>
          <Link href="/contact" className="btn-primary">
            Get Started <HiArrowRight />
          </Link>
        </motion.div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="bg-surface py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="section-label mb-3">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800">
              Unique Value Proposition
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="value-card"
              >
                <HiCheckCircle className="text-brand-500 text-3xl mx-auto mb-4" />
                <h3 className="font-bold text-lg text-navy-800 mb-2">
                  {value.title}
                </h3>
                <p className="text-navy-400 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="section-label mb-3">What Clients Say</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800">
              Hear From Our Satisfied Customers
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="testimonial-card"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <HiStar key={j} className="text-yellow-400 text-lg" />
                  ))}
                </div>
                <p className="text-navy-500 italic leading-relaxed mb-6 text-sm">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-surface-alt">
                  <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-sm">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="font-semibold text-navy-800 text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-navy-400 text-xs">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <CTABanner />
    </>
  );
}
