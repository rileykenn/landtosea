"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HiCheckCircle } from "react-icons/hi";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="Discover"
        title="Your Trusted Partner in Cleanliness and Sustainability"
        subtitle="Learn more about our commitment to exceptional cleaning services"
        image="/images/about-hero.png"
      />

      {/* ===== STORY ===== */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <p className="section-label mb-3">Learn More</p>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-6">
                Our Commitment to Exceptional Cleaning Services
              </h2>
              <p className="text-navy-400 leading-relaxed mb-4">
                Land to Sea Cleaning has transformed countless spaces in Illawarra,
                delivering exceptional cleanliness that enhances both homes and
                businesses for complete customer satisfaction.
              </p>
              <p className="text-navy-400 leading-relaxed mb-4">
                Since its inception in 2020, Land to Sea Cleaning has established
                itself as a reliable cleaning service provider in Illawarra,
                offering personalised cleaning solutions that meet each client&apos;s
                specific needs. Our skilled team uses eco-friendly products that
                not only ensure a spotless environment but also contribute to
                sustainability.
              </p>
              <p className="text-navy-400 leading-relaxed">
                Clients have repeatedly praised us for our meticulous attention to
                detail and flexibility in scheduling, making us a preferred choice
                for many households and businesses in the area.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <Image
                src="/images/construction-cleaning.png"
                alt="Our team cleaning a construction site"
                width={600}
                height={450}
                className="object-cover w-full h-[400px]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== OUR STORY ===== */}
      <section className="bg-surface py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <motion.div {...fadeInUp} className="text-center">
            <p className="section-label mb-3">Our Story</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-8">
              Discovering Our Roots: The Land to Sea Cleaning Story
            </h2>
            <p className="text-navy-400 leading-relaxed text-lg">
              Founded in 2020, Land to Sea Cleaning began with a vision to elevate
              cleaning standards in Illawarra, NSW. Our founder recognised a gap
              in the market for reliable, high-quality cleaning services that also
              prioritise sustainability. Since our inception, we have built a
              dedicated team of skilled professionals who share our commitment to
              excellence, ensuring that each client&apos;s space is treated with the
              utmost care and attention to detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== MISSION & VALUES ===== */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="section-label mb-3">Our Commitment</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800">
              Upholding Excellence in Cleaning Services
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="value-card text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <HiCheckCircle className="text-brand-500 text-2xl flex-shrink-0" />
                <h3 className="font-bold text-xl text-navy-800">Our Mission</h3>
              </div>
              <p className="text-navy-400 leading-relaxed">
                At Land to Sea Cleaning, our mission is to provide exceptional
                cleaning services that meet the diverse needs of our clients while
                prioritising environmental sustainability. We strive to create
                spotless spaces that enhance the well-being of our clients and
                contribute to a healthier planet through the use of eco-friendly
                products and practices.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="value-card text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <HiCheckCircle className="text-brand-500 text-2xl flex-shrink-0" />
                <h3 className="font-bold text-xl text-navy-800">Our Values</h3>
              </div>
              <p className="text-navy-400 leading-relaxed">
                Land to Sea Cleaning is built on the values of integrity,
                reliability, and sustainability. We are committed to exceeding our
                clients&apos; expectations by delivering meticulous cleaning services
                and fostering a culture of openness and respect. Our eco-friendly
                approach reflects our dedication not only to our clients but also
                to the environment we all share.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section className="bg-surface py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="section-label mb-3">Meet Our Experts</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800">
              The Skilled Team Behind Land to Sea Cleaning
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { name: "Wade Warren", role: "Owner" },
              { name: "Cameron Williamson", role: "Co-Founder" },
              { name: "Brooklyn Simmons", role: "Marketing Manager" },
            ].map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-28 h-28 rounded-full bg-brand-100 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-brand-600 text-2xl font-bold">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-navy-800">
                  {member.name}
                </h3>
                <p className="text-brand-500 text-sm font-medium">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
