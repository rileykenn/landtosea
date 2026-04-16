"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HiCheckCircle } from "react-icons/hi";
import { HiOutlineHeart, HiOutlineSparkles, HiOutlineUserGroup } from "react-icons/hi2";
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
        label="Meet Haley"
        title="The Heart Behind Land to Sea Cleaning Co"
        subtitle="Built on trust, consistency, and that extra touch that turns a clean space into something truly special"
        image="/images/about-hero.png"
      />

      {/* ===== INTRO ===== */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <p className="section-label mb-3">Hi, I&apos;m Haley</p>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-6">
                Founder &amp; Operations Manager of Land to Sea Cleaning Co
              </h2>
              <p className="text-navy-400 leading-relaxed mb-4">
                I&apos;m a proud mum of three very active (and very energetic!) boys,
                and someone who genuinely loves creating beautiful, clean spaces.
              </p>
              <p className="text-navy-400 leading-relaxed mb-4">
                With a background in HR and operational training within the retail
                sector, I&apos;ve always had a strong focus on systems, people, and
                delivering high standards. And fun fact — in my early career, I was
                a makeup artist, which is where my love for detail and making things
                look and feel beautiful really began.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="flex items-center justify-center"
            >
              <div className="w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-[6px] border-white ring-4 ring-brand-100">
                <Image
                  src="/Portrait.jpeg"
                  alt="Haley — Founder of Land to Sea Cleaning Co"
                  width={320}
                  height={320}
                  className="object-cover w-full h-full grayscale"
                />
              </div>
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
              Built During a Turning Point
            </h2>
            <p className="text-navy-400 leading-relaxed text-lg mb-4">
              Land to Sea Cleaning Co was built during a turning point in my life —
              after having my youngest boys, I knew I wanted more flexibility and the
              ability to create a life that worked around my family, not the other
              way around.
            </p>
            <p className="text-navy-400 leading-relaxed text-lg">
              Like many mums, I was tired of workplaces that didn&apos;t understand
              that balance matters. So, I built my own.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== WHAT MAKES US DIFFERENT ===== */}
      <section className="bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="section-label mb-3">What Makes Us Different</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800">
              It&apos;s Simple — We Genuinely Care
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="value-card text-center"
            >
              <HiOutlineHeart className="text-brand-500 text-3xl mx-auto mb-4" />
              <h3 className="font-bold text-xl text-navy-800 mb-3">Beyond the Basics</h3>
              <p className="text-navy-400 leading-relaxed">
                Not just about cleaning, but about how your space feels when we
                leave. Whether it&apos;s your home, Airbnb, or a construction project,
                we take pride in delivering results that stand out.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="value-card text-center"
            >
              <HiOutlineSparkles className="text-brand-500 text-3xl mx-auto mb-4" />
              <h3 className="font-bold text-xl text-navy-800 mb-3">Attention to Detail</h3>
              <p className="text-navy-400 leading-relaxed">
                With a level of attention to detail that goes beyond the basics,
                every space we touch gets the care and precision it deserves —
                every single time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="value-card text-center"
            >
              <HiOutlineUserGroup className="text-brand-500 text-3xl mx-auto mb-4" />
              <h3 className="font-bold text-xl text-navy-800 mb-3">Like Family</h3>
              <p className="text-navy-400 leading-relaxed">
                We treat every client like an extension of our own family. Your
                preferences matter, your standards matter — and we make it our
                mission to get it just right.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== LEADERSHIP ===== */}
      <section className="bg-surface py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <motion.div {...fadeInUp} className="text-center">
            <p className="section-label mb-3">Leadership</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-8">
              Leading From the Front
            </h2>
            <p className="text-navy-400 leading-relaxed text-lg mb-4">
              I lead from the front (and often right alongside my team), and we
              treat every client like an extension of our own family. Your
              preferences matter, your standards matter — and we make it our
              mission to get it just right, every single time.
            </p>
            <p className="text-navy-400 leading-relaxed text-lg">
              Proudly servicing the <strong className="text-navy-700">Illawarra</strong> and{" "}
              <strong className="text-navy-700">Southern Highlands</strong>, Land to Sea
              Cleaning Co is built on trust, consistency, and that extra touch that
              turns a clean space into something truly special.
            </p>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
