"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HiPhone, HiMail, HiLocationMarker, HiClock } from "react-icons/hi";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";

const contactInfo = [
  {
    icon: HiPhone,
    label: "Phone",
    value: "0410 711 251",
    href: "tel:0410711251",
  },
  {
    icon: HiMail,
    label: "Email",
    value: "info@landtoseacleaning.com.au",
    href: "mailto:info@landtoseacleaning.com.au",
  },
  {
    icon: HiLocationMarker,
    label: "Location",
    value: "Kiama, NSW",
    href: "https://maps.app.goo.gl/Zzzni3j9r7S3e8wF7",
  },
  {
    icon: HiClock,
    label: "Hours",
    value: "Mon – Sat: 7am – 6pm",
    href: null,
  },
];

const serviceOptions = [
  "Residential Cleaning",
  "Commercial Cleaning",
  "Construction Cleaning",
  "Airbnb & Holiday Rental",
  "Deep Cleaning",
  "Other",
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        label="Get in Touch"
        title="Connect with Our Cleaning Experts Today"
        subtitle="We'd love to hear from you — get a free quote or ask us anything"
        image="/images/about-hero.png"
      />

      {/* ===== CONTACT SECTION ===== */}
      <section className="bg-surface py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-surface-alt">
                <h2 className="text-2xl font-bold text-navy-800 mb-2">
                  Contact Us for a Quote
                </h2>
                <p className="text-navy-400 text-sm mb-8">
                  Fill out the form below and we&apos;ll get back to you within 24
                  hours.
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-100 mx-auto mb-4 flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-brand-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-navy-800 mb-2">
                      Thank You!
                    </h3>
                    <p className="text-navy-400">
                      We&apos;ve received your message and will get back to you
                      shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          className="form-input"
                          placeholder="Your full name"
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          className="form-input"
                          placeholder="your@email.com"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          Phone
                        </label>
                        <input
                          type="tel"
                          className="form-input"
                          placeholder="04XX XXX XXX"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          Service Required
                        </label>
                        <select
                          className="form-input"
                          value={formState.service}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              service: e.target.value,
                            })
                          }
                        >
                          <option value="">Select a service</option>
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        className="form-input resize-none"
                        placeholder="Tell us about your cleaning needs..."
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            message: e.target.value,
                          })
                        }
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full justify-center">
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="contact-info-card mb-8">
                <h3 className="text-xl font-bold mb-6">Reach Out</h3>
                <p className="text-white/80 text-sm mb-8 leading-relaxed">
                  We&apos;re here to assist you with all your cleaning needs. Get
                  in touch today and let us transform your space.
                </p>
                <ul className="space-y-5">
                  {contactInfo.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="flex items-center gap-4 text-white/90 hover:text-white transition-colors"
                        >
                          <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                            <item.icon className="text-lg" />
                          </div>
                          <div>
                            <div className="text-xs text-white/60 uppercase tracking-wider font-medium">
                              {item.label}
                            </div>
                            <div className="text-sm font-medium">
                              {item.value}
                            </div>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 text-white/90">
                          <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                            <item.icon className="text-lg" />
                          </div>
                          <div>
                            <div className="text-xs text-white/60 uppercase tracking-wider font-medium">
                              {item.label}
                            </div>
                            <div className="text-sm font-medium">
                              {item.value}
                            </div>
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden shadow-sm border border-surface-alt h-[250px] bg-navy-50 flex items-center justify-center">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26284.24684825!2d150.8317!3d-34.6712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b131a36e3b!2sKiama+NSW!5e0!3m2!1sen!2sau!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Land to Sea Cleaning location — Kiama, NSW"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
