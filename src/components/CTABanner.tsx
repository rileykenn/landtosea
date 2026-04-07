"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
}

export default function CTABanner({
  title = "Book Your Cleaning Appointment Today!",
  subtitle = "Experience the difference with Land to Sea Cleaning — where cleanliness meets sustainability. Schedule now for a cleaner tomorrow.",
}: CTABannerProps) {
  return (
    <section className="cta-gradient py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {title}
        </h2>
        <p className="text-white/80 text-lg mb-8 leading-relaxed">
          {subtitle}
        </p>
        <Link href="/contact" className="btn-white">
          Get Started
          <HiArrowRight />
        </Link>
      </motion.div>
    </section>
  );
}
