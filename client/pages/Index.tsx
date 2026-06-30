import React, { useState } from "react";
import { motion } from "framer-motion";
import { MdMenu, MdClose, MdCheckCircle, MdRocket, MdPhone, MdShare, MdAssignment, MdReceiptLong, MdLocalShipping, MdEdit, MdCreditCard, MdLink, MdFactory, MdBriefcase, MdStar, MdStorefront } from "react-icons/md";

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

  const features = [
    {
      icon: <MdStorefront className="text-4xl" />,
      title: "Build & launch your online store instantly",
      description: "Create a professional online store in minutes. Showcase products, accept payments, and start selling directly without any coding."
    },
    {
      icon: <MdPhone className="text-4xl" />,
      title: "Create professional catalogs in minutes",
      description: "Add product images, enter details, and auto-generate professional catalog cards with no design skills needed."
    },
    {
      icon: <MdCheckCircle className="text-4xl" />,
      title: "Customers select products & send orders",
      description: "Receive structured orders directly from customers without any complexity on your store, WhatsApp, or through shared links."
    },
    {
      icon: <MdAssignment className="text-4xl" />,
      title: "Smart order management",
      description: "View all customer orders in one place. Update status, edit details, and track every request from your store and catalogs."
    },
    {
      icon: <MdReceiptLong className="text-4xl" />,
      title: "Simple invoicing",
      description: "Generate clean PDF invoices from catalog products and online store orders. Share instantly via WhatsApp."
    },
    {
      icon: <MdLocalShipping className="text-4xl" />,
      title: "Multiple catalogs & storefronts",
      description: "Create retail, wholesale, reseller, seasonal catalogs and multiple online stores all in one app."
    },
  ];

  const capabilities = [
    {
      icon: <MdStorefront className="text-6xl" />,
      title: "Online Store",
      description: "Build and launch your own online store instantly. Showcase your products and start selling directly with a professional storefront.",
      points: ["Professional storefront", "Direct sales channel", "Easy to customize"],
      image: "https://cdn.builder.io/api/v1/image/assets%2Fd7b161f750364383abd532445589499b%2F58a80b6ac37242ae8b1568078e348ae8?format=webp&width=800&height=1200"
    },
    {
      icon: <MdEdit className="text-6xl" />,
      title: "Fully Customizable Product Fields",
      description: "Build catalogs exactly how your business works. Add, edit, or delete fields anytime. Create custom product details.",
      points: ["Add custom fields", "Edit anytime", "Adapt to your style"],
      image: "https://cdn.builder.io/api/v1/image/assets%2Fd7b161f750364383abd532445589499b%2Fd67f8b546dba45efa767d490e00a9829?format=webp&width=800&height=1200"
    },
    {
      icon: <MdEdit className="text-6xl" />,
      title: "Bulk Editor (Save Time)",
      description: "Handle large catalogs efficiently. Edit multiple products at once. Update price, stock & fields quickly.",
      points: ["Edit multiple at once", "Quick updates", "Perfect for wholesalers"],
      image: "https://cdn.builder.io/api/v1/image/assets%2Fd7b161f750364383abd532445589499b%2F614221ad8776432aa83c3229ae0d0c97?format=webp&width=800&height=1200"
    },
    {
      icon: <MdCreditCard className="text-6xl" />,
      title: "Multi-Currency Support",
      description: "Sell anywhere in the world. Choose your preferred currency with consistent pricing across catalogs.",
      points: ["Multiple currencies", "Local & international", "Consistent pricing"],
      image: "https://cdn.builder.io/api/v1/image/assets%2Fd7b161f750364383abd532445589499b%2Fd967a2e385db4a78a51cb63335da1c69"
    },
    {
      icon: <MdLink className="text-6xl" />,
      title: "Share Features",
      description: "Share your catalog in multiple ways. Share as product images, send links, or build your online store.",
      points: ["Share product images", "Share as PDF", "Send shareable links", "Online store sharing"],
      image: "https://cdn.builder.io/api/v1/image/assets%2Fd7b161f750364383abd532445589499b%2F954db88e96474eb28c53c047db7e28f7?format=webp&width=800&height=1200"
    },
  ];

  const industries = [
    "Garments & Fashion",
    "Electronics & Accessories",
    "Hardware & Industrial",
    "Beauty & Personal Care",
    "Food & Services",
    "And more...",
  ];

  const whyCatShare = [
    "Catalog maker + online store builder + invoicing",
    "Create catalogs & receive orders instantly",
    "Manage and track all orders",
    "Generate and share PDF invoices easily",
    "Powerful product & catalog manager",
    "Custom fields for any business",
    "Bulk editing & multi-catalog support",
    "Built to help you sell faster",
  ];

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
            <a href="https://my.catshare.app/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition px-4 py-2 rounded-lg">
              Log in
            </a>
            <button onClick={() => window.open('https://play.google.com/store/apps/details?id=com.catshare.official', '_blank')} className="inline-flex items-center gap-2 min-h-10 px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-sm font-semibold text-white transition">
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
              <a href="https://my.catshare.app/login" className="flex min-h-12 items-center justify-center rounded-lg border-2 border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 text-center text-sm font-semibold text-gray-900 transition">
                Log in
              </a>
              <button onClick={() => window.open('https://play.google.com/store/apps/details?id=com.catshare.official', '_blank')} className="flex min-h-12 items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 text-center text-sm font-semibold text-white transition">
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
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200">
              <MdRocket className="text-blue-600" />
              <span className="text-sm font-bold text-blue-600">SHARE FASTER. SELL QUICKER. GET ORDERS SMARTER.</span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.2] tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
              Online Store Builder, Catalog Maker & Invoicing App
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-600 sm:mt-8 sm:text-lg lg:text-xl">
              CatShare helps you build online stores, create catalogs, receive customer orders, manage them, and share professional invoices — all in one powerful app. From store → to order → to invoice, everything is handled in one place.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-10 flex w-full max-w-md flex-col gap-4 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center"
            >
              <button onClick={() => window.open('https://play.google.com/store/apps/details?id=com.catshare.official', '_blank')} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-8 py-3 text-sm font-bold text-white transition sm:w-auto">
                Download Now
              </button>
              <a href="https://my.catshare.app/login" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 px-8 py-3 text-sm font-semibold text-gray-900 transition sm:w-auto">
                Log in
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Create, Share & Get Orders */}
      <section id="features" className="relative py-16 sm:py-24 bg-gray-50 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              <MdRocket className="inline text-4xl mr-2" /> Build, Sell & Scale Your Business
            </h2>
            <p className="mt-4 text-gray-600 sm:text-lg">
              Launch your online store and turn your catalog into a sales machine with CatShare
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {features.slice(0, 3).map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-gray-200 bg-white p-8 hover:shadow-lg hover:border-blue-200 transition-all"
              >
                <div className="text-4xl mb-4 text-gray-700">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                <p className="mt-3 text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 text-center text-gray-600">
            <p>No website. No complexity. Just faster selling.</p>
          </div>
        </div>
      </section>

      {/* Smart Features Grid */}
      <section className="relative py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {features.slice(3).map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-gray-200 bg-white p-8 hover:shadow-lg hover:border-blue-200 transition-all"
              >
                <div className="text-4xl mb-4 text-gray-700">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                <p className="mt-3 text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Capabilities Sections */}
      <section className="relative py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Everything You Need to Run Your Online Store
            </h2>
          </motion.div>

          <div className="space-y-16">
            {capabilities.map((cap, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid gap-12 lg:grid-cols-2 lg:items-center ${i % 2 === 1 ? "lg:auto-cols-fr" : ""}`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="text-6xl mb-4 text-gray-700">{cap.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{cap.title}</h3>
                  <p className="text-gray-600 text-lg mb-6">{cap.description}</p>
                  <ul className="space-y-3">
                    {cap.points.map((point, j) => (
                      <li key={j} className="flex items-center gap-3 text-gray-700">
                        <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-80 flex items-center justify-center text-gray-400 border border-gray-300 overflow-hidden ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  {cap.image ? (
                    <img src={cap.image} alt={cap.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center">
                      <div className="text-6xl mb-4 text-gray-700">{cap.icon}</div>
                      <p className="text-sm">Feature Preview</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Works for All Industries */}
      <section className="relative py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              🏭 Works for All Industries
            </h2>
            <p className="mt-4 text-gray-600 sm:text-lg">
              CatShare adapts to your business. Create custom industries with your own fields.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-2 md:grid-cols-3"
          >
            {industries.map((industry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-gray-200 bg-gradient-to-br from-blue-50 to-transparent p-6 hover:shadow-md transition-all text-center"
              >
                <p className="font-semibold text-gray-900">{industry}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Perfect For */}
      <section className="relative py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              💼 Perfect For
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2 md:grid-cols-3"
          >
            {[
              "Small & medium businesses",
              "Wholesalers & resellers",
              "Shop owners",
              "Online sellers",
              "Service providers",
              "Entrepreneurs",
            ].map((business, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-4 rounded-lg bg-white border border-gray-200 hover:border-blue-200 transition-all"
              >
                <MdCheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0" />
                <span className="font-medium text-gray-900">{business}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why CatShare */}
      <section className="relative py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              ⭐ Why CatShare?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {whyCatShare.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4 p-4 rounded-lg bg-blue-50 border border-blue-100"
              >
                <span className="text-2xl">✔</span>
                <p className="text-gray-900 font-medium">{reason}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-20 sm:py-28 bg-gray-50 scroll-mt-20 border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Choose Your Plan */}
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Choose Your Plan
            </h2>
            <p className="mt-4 text-gray-600 sm:text-lg">
              Select the plan that fits your needs. Upgrade anytime to unlock unlimited features.
            </p>
          </motion.div>

          {/* Pricing Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-2 mb-16"
          >
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl p-8 border-2 border-gray-200 bg-white hover:border-gray-300 transition-all"
            >
              <h3 className="text-2xl font-bold text-gray-900">Free</h3>
              <p className="mt-2 text-sm text-gray-600">Perfect for getting started with CatShare's core features.</p>
              <div className="mt-6">
                <p className="text-4xl font-bold text-gray-900">₹0<span className="text-lg text-gray-600 font-normal"> Forever</span></p>
              </div>

              <div className="mt-8 space-y-4">
                <div>
                  <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Included</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Up to 50 products</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Up to 3 catalogues</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Product Editing</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Bulk Editor</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Basic Themes</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">1 PDF export per day</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">1 shareable order link per day</span>
                    </li>
                  </ul>
                </div>
              </div>

              <button className="mt-8 w-full py-3 px-4 rounded-lg font-semibold text-gray-900 bg-gray-100 hover:bg-gray-200 transition">
                Manage Account
              </button>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl p-8 border-2 border-blue-500 bg-white shadow-lg relative"
            >
              <div className="absolute -top-3 right-8 inline-block px-4 py-1 bg-blue-600 text-white text-sm font-bold rounded-full">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Pro</h3>
              <p className="mt-2 text-sm text-gray-600">Unlock unlimited possibilities and professional features.</p>
              <div className="mt-6">
                <p className="text-4xl font-bold text-gray-900">₹299<span className="text-lg text-gray-600 font-normal">/month</span></p>
              </div>

              <div className="mt-8 space-y-4">
                <div>
                  <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Everything in Free, plus:</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Unlimited Products</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Unlimited Catalogues</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Advanced Bulk Editor</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Watermark Control</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Multiple Product Images</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Stock Control</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Slab Pricing</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Product Variants</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Homepage Builder</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Custom Domain</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Payment Integration</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Shipping Integration</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Share as Link</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Glass Theme Access</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Unlimited PDF exports & order links</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MdCheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Email Support</span>
                    </li>
                  </ul>
                </div>
              </div>

              <button className="mt-8 w-full py-3 px-4 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition">
                Upgrade Now
              </button>
            </motion.div>
          </motion.div>

          {/* Feature Comparison Table */}
          <motion.div {...fadeUp} className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="text-left px-6 py-4 font-bold text-gray-900">Feature</th>
                    <th className="text-center px-6 py-4 font-bold text-gray-900">Free</th>
                    <th className="text-center px-6 py-4 font-bold text-gray-900">Pro</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Product Creation</td>
                    <td className="px-6 py-4 text-center text-gray-600">Up to 50</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Unlimited</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Catalogue Creation</td>
                    <td className="px-6 py-4 text-center text-gray-600">Up to 3</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Unlimited</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Product Images</td>
                    <td className="px-6 py-4 text-center text-gray-600">Limited</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Multiple Images</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Slab Pricing</td>
                    <td className="px-6 py-4 text-center text-gray-600">-</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Available</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Product Variants</td>
                    <td className="px-6 py-4 text-center text-gray-600">-</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Available</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Watermark Settings</td>
                    <td className="px-6 py-4 text-center text-gray-600">"Created using CatShare" (fixed)</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Full control</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Stock Control</td>
                    <td className="px-6 py-4 text-center text-gray-600">-</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Available</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">PDF generation (per day)</td>
                    <td className="px-6 py-4 text-center text-gray-600">1</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Unlimited</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Shareable order links (per day)</td>
                    <td className="px-6 py-4 text-center text-gray-600">1</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Unlimited</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Bulk Editor</td>
                    <td className="px-6 py-4 text-center text-gray-600">Basic</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Advanced</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Homepage Builder</td>
                    <td className="px-6 py-4 text-center text-gray-600">-</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Available</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Custom Domain</td>
                    <td className="px-6 py-4 text-center text-gray-600">-</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Available</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Payment Integration</td>
                    <td className="px-6 py-4 text-center text-gray-600">-</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Available</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Shipping Integration</td>
                    <td className="px-6 py-4 text-center text-gray-600">-</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Available</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Share as Link</td>
                    <td className="px-6 py-4 text-center text-gray-600">-</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Available</p>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900 font-medium">Glass Theme</td>
                    <td className="px-6 py-4 text-center text-gray-600">Locked</td>
                    <td className="px-6 py-4 text-center">
                      <MdCheckCircle className="h-6 w-6 text-blue-600 mx-auto" />
                      <p className="text-xs text-gray-600 mt-1">Available</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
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
      <section className="relative py-20 sm:py-28 border-t border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-900 sm:text-4xl"
          >
            🚀 Start Selling Smarter
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-6 text-base text-gray-600 text-pretty sm:text-lg max-w-2xl mx-auto"
          >
            Download CatShare and turn your catalogs into real business growth. Create catalogs, manage orders, and share invoices — all in one app.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-4"
          >
            <button onClick={() => window.open('https://play.google.com/store/apps/details?id=com.catshare.official', '_blank')} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-8 py-3 text-sm font-bold text-white transition">
              Download Now
            </button>
            <a href="https://my.catshare.app/login" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 px-8 py-3 text-sm font-semibold text-gray-900 transition">
              Log in
            </a>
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
