"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowRight, HiCalendar } from "react-icons/hi";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";

const posts = [
  {
    title: "The Ultimate Post-Construction Cleaning Checklist",
    excerpt:
      "Moving into a new build? Our comprehensive checklist covers every step of the post-construction cleaning process, from rough cleans to final polish. Learn how professionals tackle dust, debris, and adhesive residue to deliver a move-in ready space.",
    date: "March 15, 2026",
    category: "Construction",
    image: "/images/construction-cleaning.png",
  },
  {
    title: "5 Tips for Keeping Your Airbnb Guest-Ready Between Bookings",
    excerpt:
      "Fast turnover cleans are the secret to five-star Airbnb reviews. Discover our top tips for efficient, thorough cleans that keep your short-term rental sparkling and your guests impressed — from linen management to kitchen deep-cleans.",
    date: "February 28, 2026",
    category: "Airbnb",
    image: "/images/airbnb-property.png",
  },
  {
    title: "Why Eco-Friendly Cleaning Products Actually Work Better",
    excerpt:
      "There is a common myth that green cleaning products can not compete with chemical alternatives. We break down the science behind eco-friendly cleaning solutions and explain why they deliver superior results for your health and the environment.",
    date: "January 12, 2026",
    category: "Sustainability",
    image: "/images/blog-cleaning-tips.png",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        label="Our Blog"
        title="Expert Cleaning Tips and Insights"
        subtitle="Stay up to date with the latest cleaning tips, industry insights, and company news"
        image="/images/about-hero.png"
      />

      {/* ===== BLOG GRID ===== */}
      <section className="bg-surface py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="blog-card group"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-navy-400 text-xs mb-3">
                    <HiCalendar />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-bold text-lg text-navy-800 mb-3 leading-snug group-hover:text-brand-500 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-navy-400 text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1 text-brand-500 font-semibold text-sm hover:gap-2 transition-all"
                  >
                    Read Post <HiArrowRight />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
