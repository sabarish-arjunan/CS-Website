import React, { useState } from "react";
import { motion } from "framer-motion";
import { MdMenu, MdClose, MdArrowForward } from "react-icons/md";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

export default function Website() {
  const [mobileNav, setMobileNav] = useState(false);

  const navItems = [
    { href: "#features", label: "Features" },
    { href: "#pricing", label: "Pricing" },
    { href: "#blog", label: "Blog" },
  ] as const;

  const navLinkClass =
    "text-sm font-medium text-gray-600 transition-all hover:text-gray-900 focus:outline-none rounded-lg";

  const desktopNav = (
    <>
      {navItems.map((item) => (
        <a key={item.href} href={item.href} className={`${navLinkClass} px-1 py-2`}>
          {item.label}
        </a>
      ))}
    </>
  );

  const mobileNavLinks = (
    <>
      {navItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={`${navLinkClass} -mx-2 flex min-h-12 items-center px-3 py-2 active:bg-gray-100`}
          onClick={() => setMobileNav(false)}
        >
          {item.label}
        </a>
      ))}
    </>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-gray-900 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pb-3 pt-4 sm:gap-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <a href="#" className="flex items-center gap-2.5 min-w-0 group" onClick={() => setMobileNav(false)}>
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F2fb1b9f57696434fbc132635e0ffe287%2Fcf71915ef2d845d7a689a864415a5328"
                alt="CatShare Logo"
                className="h-10 w-10 shrink-0 object-contain"
              />
              <span className="truncate text-lg font-bold text-gray-900 sm:text-xl">CatShare</span>
            </a>
          </div>

          <nav className="hidden items-center gap-8 md:flex">{desktopNav}</nav>

          <div className="hidden items-center gap-3 sm:flex">
            <button className="text-sm font-medium text-gray-600 hover:text-gray-900 transition px-4 py-2 rounded-lg">
              Log in
            </button>
            <button className="inline-flex items-center gap-2 min-h-10 px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-sm font-semibold text-white transition">
              Download
            </button>
          </div>

          <button
            type="button"
            className="flex min-h-10 min-w-10 items-center justify-center rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 active:bg-gray-200 transition-colors md:hidden"
            onClick={() => setMobileNav((v) => !v)}
            aria-expanded={mobileNav}
            aria-label={mobileNav ? "Close menu" : "Open menu"}
          >
            {mobileNav ? <MdClose className="h-6 w-6" /> : <MdMenu className="h-6 w-6" />}
          </button>
        </div>

        {mobileNav && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border-t border-gray-200 bg-white/80 backdrop-blur-xl px-4 py-4 md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Page sections">
              {mobileNavLinks}
            </nav>
            <div className="mt-4 flex flex-col gap-3 border-t border-gray-200 pt-4">
              <button className="flex min-h-12 items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 text-center text-sm font-semibold text-white transition">
                Download
              </button>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl font-bold leading-[1.2] tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
              Run your business.<br />
              Not your catalog.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-600 sm:mt-8 sm:text-lg lg:text-xl">
              Create, share and sell your products in seconds.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-10 flex w-full max-w-md flex-col gap-4 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center"
            >
              <button className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-8 py-3 text-sm font-bold text-white transition sm:w-auto">
                Download
              </button>
              <button className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 px-8 py-3 text-sm font-semibold text-gray-900 transition sm:w-auto">
                Try Free
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Content Section - Intro */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <motion.div {...fadeUp}>
            <p className="text-gray-600 sm:text-lg">
              With CatShare, your entire product catalogue is always ready.
            </p>
            <p className="text-gray-600 sm:text-lg">
              Share instantly, stay organized, and focus on growing your business.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Share Instantly Section - Features */}
      <section id="features" className="relative py-16 sm:py-24 bg-white scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div {...fadeUp} className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Share instantly
              </h2>
              <p className="mt-4 text-gray-600 sm:text-lg leading-relaxed">
                Send your products to customers in one tap.
                <br />
                No more sending photos one by one.
              </p>
            </motion.div>
            <motion.div {...fadeUp} className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative w-64 h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl shadow-2xl flex items-center justify-center text-gray-400 border border-gray-300">
                <div className="flex flex-col gap-3 items-center">
                  <div className="text-4xl">📱</div>
                  <p className="text-sm">Product Preview</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stay Organized Section */}
      <section className="relative py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div {...fadeUp} className="flex justify-center lg:justify-start">
              <div className="relative w-64 h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl shadow-2xl flex items-center justify-center text-gray-400 border border-gray-300">
                <div className="flex flex-col gap-3 items-center">
                  <div className="text-4xl">📱</div>
                  <p className="text-sm">Catalog View</p>
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeUp}>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Stay organized
              </h2>
              <p className="mt-4 text-gray-600 sm:text-lg leading-relaxed">
                All your products in one place.
                <br />
                No more searching through your gallery.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sell Smarter Section */}
      <section className="relative py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div {...fadeUp}>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Sell smarter
              </h2>
              <p className="mt-4 text-gray-600 sm:text-lg leading-relaxed">
                Share order links and let customers respond easily.
              </p>
            </motion.div>
            <motion.div {...fadeUp} className="flex justify-center lg:justify-end">
              <div className="relative w-64 h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl shadow-2xl flex items-center justify-center text-gray-400 border border-gray-300">
                <div className="flex flex-col gap-3 items-center">
                  <div className="text-4xl">💬</div>
                  <p className="text-sm">Order Form</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* More Time Section */}
      <section className="relative py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div {...fadeUp} className="flex justify-center lg:justify-start">
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-80 w-full flex items-center justify-center text-gray-400 border border-gray-300 shadow-lg">
                <div className="text-center">
                  <div className="text-6xl mb-4">👨‍👩‍👧</div>
                  <p className="text-sm">Happy Sellers</p>
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeUp}>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                More time for what matters
              </h2>
              <p className="mt-4 text-gray-600 sm:text-lg leading-relaxed">
                Spend less time managing catalogues
                <br />
                and more time growing your business – simply enjoying life.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Build Online Store Section */}
      <section className="relative py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div {...fadeUp}>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Build your online store
              </h2>
              <p className="mt-4 text-gray-600 sm:text-lg leading-relaxed">
                Create a professional online storefront without coding. Showcase your products, set prices, and accept orders directly from customers online with our built-in store builder.
              </p>
              <ul className="mt-6 space-y-3 text-gray-600">
                <li className="flex items-center gap-3">
                  <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">✓</span>
                  <span>Customizable store templates</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">✓</span>
                  <span>Accept payments securely</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">✓</span>
                  <span>Real-time inventory updates</span>
                </li>
              </ul>
            </motion.div>
            <motion.div {...fadeUp} className="flex justify-center lg:justify-end">
              <div className="relative w-64 h-96 bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl shadow-2xl flex items-center justify-center text-blue-400 border border-blue-200">
                <div className="flex flex-col gap-3 items-center">
                  <div className="text-4xl">🏪</div>
                  <p className="text-sm">Online Store</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Built For Section */}
      <section className="relative py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Built for modern sellers
            </h2>
            <p className="mt-4 text-gray-600 sm:text-lg max-w-2xl mx-auto">
              Whether you're a wholesaler, reseller, or shop owner,
              <br />
              CatShare helps you present your products professionally and close deals faster.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Your Data Safe Section */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Your data, always safe
            </h2>
            <p className="mt-4 text-gray-600 sm:text-lg max-w-2xl mx-auto">
              Your products and business details are securely stored
              <br />
              and always accessible when you need them.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-20 sm:py-28 bg-gray-50 scroll-mt-20 border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-gray-600 sm:text-lg">
              Choose the plan that works best for your business
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-3"
          >
            {[
              { name: "Starter", price: "Free", features: ["Basic catalog", "Share products", "5 orders/month"] },
              { name: "Professional", price: "$9.99", features: ["Advanced catalog", "Unlimited orders", "Custom branding", "Analytics"] },
              { name: "Enterprise", price: "Custom", features: ["Everything in Pro", "Priority support", "API access", "Custom features"] },
            ].map((plan) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`rounded-2xl p-8 border-2 transition-all ${
                  plan.name === "Professional"
                    ? "border-blue-500 bg-white shadow-lg scale-105"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <p className="mt-4 text-3xl font-bold text-gray-900">{plan.price}</p>
                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-gray-600">
                      <span className="text-blue-600 font-bold">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`mt-8 w-full py-3 rounded-lg font-semibold transition ${
                  plan.name === "Professional"
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="relative py-20 sm:py-28 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Latest from our blog
            </h2>
            <p className="mt-4 text-gray-600 sm:text-lg">
              Tips, guides, and insights for growing your business
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-3"
          >
            {[
              { title: "How to Scale Your Wholesale Business", date: "Mar 15, 2024", category: "Business" },
              { title: "5 Tips for Better Product Photography", date: "Mar 10, 2024", category: "Tips" },
              { title: "WhatsApp Commerce: A Complete Guide", date: "Mar 5, 2024", category: "Guide" },
            ].map((post) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-gray-200 bg-white p-8 hover:shadow-lg hover:border-gray-300 transition-all cursor-pointer"
              >
                <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4">
                  {post.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition">
                  {post.title}
                </h3>
                <p className="mt-4 text-sm text-gray-500">{post.date}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 sm:py-28 border-t border-gray-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-900 sm:text-4xl"
          >
            Start sharing your catalogue the smart way
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-4"
          >
            <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-8 py-3 text-sm font-bold text-white transition">
              Download App
            </button>
            <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 px-8 py-3 text-sm font-semibold text-gray-900 transition">
              Start Free Trial
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-gray-200 bg-white py-12 text-gray-600 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-4 sm:flex-row sm:gap-6 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F2fb1b9f57696434fbc132635e0ffe287%2Fcf71915ef2d845d7a689a864415a5328"
              alt="CatShare Logo"
              className="h-8 w-8 shrink-0 object-contain"
            />
            <span className="font-semibold text-gray-900 whitespace-nowrap">CatShare</span>
          </div>
          <nav
            className="flex w-full max-w-sm flex-col items-stretch gap-2 text-sm sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-end sm:gap-x-8 sm:gap-y-2"
            aria-label="Footer"
          >
            <a href="#" className="inline-flex items-center justify-center rounded-lg hover:text-gray-900 transition sm:inline sm:py-1">
              Features
            </a>
            <a href="#" className="inline-flex items-center justify-center rounded-lg hover:text-gray-900 transition sm:inline sm:py-1">
              Privacy
            </a>
            <a href="#" className="inline-flex items-center justify-center rounded-lg hover:text-gray-900 transition sm:inline sm:py-1">
              Terms
            </a>
          </nav>
        </div>
        <p className="mt-10 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} CatShare
        </p>
      </footer>
    </div>
  );
}
