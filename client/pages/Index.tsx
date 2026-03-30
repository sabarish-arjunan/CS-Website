import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MdAutoAwesome,
  MdCloud,
  MdSecurity,
  MdSpeed,
  MdImage,
  MdEdit,
  MdShoppingBag,
  MdShare,
  MdPhoneAndroid,
  MdInventory2,
  MdPalette,
  MdCheckCircle,
  MdMenu,
  MdClose,
  MdArrowForward,
} from "react-icons/md";

const PLAY_STORE =
  "https://play.google.com/store/apps/details?id=com.catshare.official";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: {
    staggerChildren: 0.1,
    delayChildren: 0.2,
  },
};

export default function Website() {
  const [mobileNav, setMobileNav] = useState(false);
  const [openFeature, setOpenFeature] = useState<string | null>(null);

  const pillars = [
    {
      title: "Your catalogue",
      subtitle: "Single source of truth",
      body: "Products, photos, subtitles, and custom fields—organised by category. Multiple catalogues with different prices for wholesale, distributors, and every channel you sell through.",
      icon: <MdInventory2 className="w-8 h-8" />,
      gradient: "from-cyan-400 to-blue-500",
    },
    {
      title: "Shareable order links",
      subtitle: "Customers order clearly",
      body: "Generate a link to a tidy order page: buyers pick quantities, see line totals and pack rules, then send the order to you on WhatsApp—less typing mistakes and fewer \"how much?\" chats.",
      icon: <MdShare className="w-8 h-8" />,
      gradient: "from-blue-400 to-cyan-500",
    },
    {
      title: "Share-ready visuals",
      subtitle: "Look professional",
      body: "Render product tiles with your prices and watermarks. Batch output images you can drop into WhatsApp, Instagram, or PDFs—without redesigning every slide.",
      icon: <MdImage className="w-8 h-8" />,
      gradient: "from-cyan-300 to-blue-400",
    },
  ];

  const features = [
    {
      id: "order-links",
      icon: <MdShoppingBag className="w-6 h-6" />,
      title: "Order forms & WhatsApp",
      blurb: "Public order pages from your live catalogue.",
      detail:
        "Share a secure link; customers adjust quantity, see subtotals, and open WhatsApp with a structured message. You keep control of pricing and stock context.",
    },
    {
      id: "multi-catalog",
      icon: <MdAutoAwesome className="w-6 h-6" />,
      title: "Multiple catalogues",
      blurb: "Different price lists, one product set.",
      detail:
        "Wholesale, reseller, or custom catalogues—each with its own prices and units while you maintain one master list of products.",
    },
    {
      id: "render",
      icon: <MdPalette className="w-6 h-6" />,
      title: "Image rendering & watermarks",
      blurb: "Branded PNGs in bulk.",
      detail:
        "Render catalogue tiles with watermark text, placement, and styling. Batch-render many products at once for campaigns or price updates.",
    },
    {
      id: "bulk",
      icon: <MdEdit className="w-6 h-6" />,
      title: "Bulk editing",
      blurb: "Update many SKUs at once.",
      detail:
        "Select multiple products to change categories, fields, or prices together—handy after supplier updates or seasonal changes.",
    },
    {
      id: "backup",
      icon: <MdCloud className="w-6 h-6" />,
      title: "Backup, restore & sync",
      blurb: "Protect years of catalogue work.",
      detail:
        "Export full backups (including images and catalogue setup). Cloud sync helps you pick up on another phone or after a reinstall.",
    },
    {
      id: "speed",
      icon: <MdSpeed className="w-6 h-6" />,
      title: "Built for daily use",
      blurb: "Fast on real devices.",
      detail:
        "Optimised lists, background rendering where it helps, and an interface tuned for shop-floor speed—not just demo screenshots.",
    },
    {
      id: "security",
      icon: <MdSecurity className="w-6 h-6" />,
      title: "Your account, your data",
      blurb: "Sign-in and sync you control.",
      detail:
        "Account-based access with encrypted traffic to sync servers. You choose what to share publicly (e.g. order links) vs. keep private in the app.",
    },
  ];

  const steps = [
    {
      n: "01",
      title: "Set up your fields",
      text: "Pick the product fields that match your trade—sizes, SKUs, MOQ, or anything you track.",
    },
    {
      n: "02",
      title: "Build your catalogue",
      text: "Add products, photos, categories, and prices. Spin up extra catalogues for different buyers or margins.",
    },
    {
      n: "03",
      title: "Render or share",
      text: "Export polished images—or create an order link so customers choose qty and message you on WhatsApp.",
    },
    {
      n: "04",
      title: "Backup & grow",
      text: "Snapshot your data, sync across devices, and iterate as your range grows.",
    },
  ];

  const audiences = [
    "Wholesale & distributors",
    "Shops and teams using supplier price lists",
    "Resellers and multi-channel sellers",
    "Small brands sharing ranges on chat apps",
  ];

  const navItems = [
    { href: "#pillars", label: "Overview" },
    { href: "#features", label: "Features" },
    { href: "#how", label: "How it works" },
  ] as const;

  const navLinkClass =
    "text-sm font-medium text-white/60 transition-all hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900/40 rounded-lg";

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
          className={`${navLinkClass} -mx-2 flex min-h-12 items-center px-3 py-2 active:bg-white/10`}
          onClick={() => setMobileNav(false)}
        >
          {item.label}
        </a>
      ))}
    </>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-white antialiased [text-size-adjust:100%]">
      {/* Animated background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-1/2 w-[800px] h-[800px] bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 -left-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/60 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:gap-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <a href="#" className="flex items-center gap-2.5 min-w-0 group" onClick={() => setMobileNav(false)}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/20 ring-1 ring-white/20 group-hover:shadow-cyan-500/40 transition-all">
                <img src="/CatShare_logo.png" alt="" className="h-7 w-auto object-contain" />
              </span>
              <span className="truncate text-lg font-bold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent sm:text-xl">CatShare</span>
            </a>
          </div>

          <nav className="hidden items-center gap-8 md:flex">{desktopNav}</nav>

          <div className="hidden items-center gap-3 sm:flex">
            <a
              href={PLAY_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-500/20 hover:from-cyan-400/30 hover:to-blue-500/30 backdrop-blur-xl border border-white/20 hover:border-white/40 text-sm font-semibold text-white shadow-lg hover:shadow-cyan-500/20 transition-all"
            >
              <MdPhoneAndroid className="w-4 h-4" />
              Download
            </a>
          </div>

          <button
            type="button"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-xl text-white/60 hover:text-white hover:bg-white/10 active:bg-white/20 transition-colors md:hidden"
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
            className="border-t border-white/10 bg-slate-950/80 backdrop-blur-xl px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Page sections">
              {mobileNavLinks}
            </nav>
            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
              <a
                href={PLAY_STORE}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400/20 to-blue-500/20 backdrop-blur-xl border border-white/20 text-center text-sm font-semibold text-white shadow-lg transition-all"
                onClick={() => setMobileNav(false)}
              >
                <MdPhoneAndroid className="w-4 h-4" />
                Download App
              </a>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden pt-12 sm:pt-24 lg:pt-32 pb-20">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 backdrop-blur-xl"
            >
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <p className="text-xs font-semibold tracking-wide text-cyan-300">Share faster · Sell quicker</p>
            </motion.div>

            <h1 className="text-4xl font-bold leading-[1.2] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              The catalogue app for sellers who live on{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">WhatsApp</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 text-pretty sm:mt-8 sm:text-lg lg:text-xl">
              CatShare keeps your products, prices, and pack rules organised—then turns them into{" "}
              <span className="font-semibold text-white/90">shareable order pages</span> and{" "}
              <span className="font-semibold text-white/90">branded product images</span> so buyers know what to order and what it costs.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-10 flex w-full max-w-md flex-col gap-4 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href={PLAY_STORE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 text-sm font-bold text-white shadow-2xl shadow-cyan-500/40 transition hover:shadow-cyan-500/60 hover:scale-105 active:scale-95 sm:w-auto group"
              >
                <MdPhoneAndroid className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Get on Google Play
              </a>
              <a
                href={PLAY_STORE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full border-2 border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-xl transition-all hover:scale-105 active:scale-95 sm:w-auto"
              >
                View on Play Store
                <MdArrowForward className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-16 sm:mt-20 grid gap-4 sm:grid-cols-3"
          >
            {[
              { k: "Order links", v: "Qty + line totals → WhatsApp", icon: "📱" },
              { k: "Multi-catalogue", v: "Wholesale, custom price lists", icon: "📦" },
              { k: "Renders", v: "Watermarks & batch export", icon: "🎨" },
            ].map((s, i) => (
              <motion.div
                key={s.k}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl px-5 py-4 hover:border-cyan-400/40 hover:from-white/15 hover:to-cyan-500/10 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{s.icon}</span>
                  <div className="text-[0.7rem] font-bold uppercase tracking-wider text-cyan-300/70">{s.k}</div>
                </div>
                <div className="text-sm font-medium leading-snug text-white/80 group-hover:text-white/90 transition">{s.v}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Three pillars */}
      <section id="pillars" className="scroll-mt-[4.5rem] border-y border-white/5 relative py-20 sm:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              What CatShare does
            </h2>
            <p className="mt-4 text-base text-white/60 sm:text-lg">
              Three connected ideas—so your range stays consistent whether you share a price list or take an order.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-6 lg:grid-cols-3"
          >
            {pillars.map((p, i) => (
              <motion.article
                key={p.title}
                variants={fadeUp}
                className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-xl p-8 hover:border-cyan-400/50 hover:from-white/15 hover:to-cyan-500/10 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`mb-6 inline-flex rounded-xl bg-gradient-to-br ${p.gradient} p-4 text-white shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all`}
                >
                  {p.icon}
                </motion.div>
                <h3 className="text-2xl font-bold text-white group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-blue-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">{p.title}</h3>
                <p className="mt-2 text-sm font-semibold text-cyan-300/80 group-hover:text-cyan-300 transition">{p.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/70 group-hover:text-white/80 transition">{p.body}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features grid */}
      <section id="features" className="scroll-mt-[4.5rem] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              Everything in one place
            </h2>
            <p className="mt-4 text-base text-white/60 sm:text-lg">
              Tap a card for more detail—download the app to get started.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((f, i) => {
              const expanded = openFeature === f.id;
              return (
                <motion.button
                  key={f.id}
                  variants={fadeUp}
                  type="button"
                  onClick={() => setOpenFeature(expanded ? null : f.id)}
                  className={`group min-h-[6rem] rounded-2xl border p-6 text-left transition-all duration-300 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 backdrop-blur-xl ${
                    expanded
                      ? "border-cyan-400/60 bg-gradient-to-br from-cyan-500/25 to-blue-500/15 shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-400/20"
                      : "border-white/10 bg-gradient-to-br from-white/10 to-transparent hover:border-white/20 hover:from-white/15 shadow-lg hover:shadow-xl hover:shadow-cyan-500/10"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: -10 }}
                    className={`mb-3 inline-flex rounded-lg p-2.5 transition-all ${expanded ? "bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-lg shadow-cyan-500/30" : "bg-white/15 text-white/80 group-hover:bg-white/20 group-hover:text-white"}`}
                  >
                    {f.icon}
                  </motion.div>
                  <h3 className="font-bold text-white text-base">{f.title}</h3>
                  <p className="mt-1 text-sm text-white/70 group-hover:text-white/80 transition">{f.blurb}</p>
                  {expanded && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 border-t border-white/20 pt-4 text-sm leading-relaxed text-white/70"
                    >
                      {f.detail}
                    </motion.p>
                  )}
                  <span className="mt-4 inline-block text-xs font-semibold text-cyan-300">
                    {expanded ? "→ Close" : "→ More"}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-[4.5rem] border-y border-white/5 relative py-20 sm:py-28">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              How it works
            </h2>
            <p className="mt-4 text-base text-white/60 sm:text-lg">
              From empty catalogue to shared orders and images.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                variants={fadeUp}
                className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-xl p-8 hover:border-cyan-400/50 hover:from-white/15 hover:to-cyan-500/10 transition-all duration-300"
              >
                <span className="text-5xl font-black tabular-nums text-cyan-400/20 group-hover:text-cyan-400/30 transition">{s.n}</span>
                <h3 className="mt-4 font-bold text-white text-lg group-hover:text-cyan-300 transition">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70 group-hover:text-white/80 transition">{s.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Audience + trust */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:gap-16 sm:px-6 lg:grid-cols-2 lg:items-center">
          <motion.div {...fadeUp}>
            <h2 className="text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              Built for real selling workflows
            </h2>
            <p className="mt-6 text-base text-white/70 sm:text-lg leading-relaxed">
              If you already send PDFs, voice notes, or photo collages to confirm orders, CatShare replaces the guesswork with structured catalogue data—without forcing you into a heavy ERP.
            </p>
            <ul className="mt-8 space-y-4 sm:mt-10">
              {audiences.map((a) => (
                <motion.li
                  key={a}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 text-base text-white/80 hover:text-white transition"
                >
                  <MdCheckCircle className="mt-0.5 h-6 w-6 shrink-0 text-cyan-400 flex-shrink-0" />
                  <span className="font-medium">{a}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            {...fadeUp}
            className="group rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-white/5 backdrop-blur-xl p-10 hover:border-cyan-400/40 hover:from-cyan-500/15 hover:to-blue-500/10 transition-all shadow-2xl hover:shadow-cyan-500/20"
          >
            <h3 className="text-2xl font-bold text-white">Why teams stick with it</h3>
            <ul className="mt-8 space-y-5 text-base text-white/80">
              <li className="flex gap-4 group/item">
                <MdCheckCircle className="h-6 w-6 shrink-0 text-cyan-400 flex-shrink-0 group-hover/item:text-cyan-300 transition" />
                <span className="group-hover/item:text-white transition">Mobile-first: manage the floor from your phone.</span>
              </li>
              <li className="flex gap-4 group/item">
                <MdCheckCircle className="h-6 w-6 shrink-0 text-cyan-400 flex-shrink-0 group-hover/item:text-cyan-300 transition" />
                <span className="group-hover/item:text-white transition">Cloud backup and sync across devices when you sign in.</span>
              </li>
              <li className="flex gap-4 group/item">
                <MdCheckCircle className="h-6 w-6 shrink-0 text-cyan-400 flex-shrink-0 group-hover/item:text-cyan-300 transition" />
                <span className="group-hover/item:text-white transition">Pro features available—download and try free, upgrade when needed.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative border-t border-white/5 py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-cyan-500/10 pointer-events-none" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl"
          >
            Try CatShare on your next catalogue update
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-6 text-base text-white/70 text-pretty sm:text-lg max-w-2xl mx-auto"
          >
            Download from Google Play, add a few products, and share your first order link or render.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-10 flex justify-center"
          >
            <a
              href={PLAY_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-10 py-4 text-base font-bold text-white shadow-2xl shadow-cyan-500/50 transition hover:shadow-cyan-500/70 hover:scale-110 active:scale-95 group"
            >
              <MdPhoneAndroid className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Download on Google Play
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/5 bg-gradient-to-t from-slate-950 to-transparent py-12 pb-[max(3rem,env(safe-area-inset-bottom))] text-white/50 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-4 sm:flex-row sm:gap-6 sm:px-6">
          <div className="flex items-center gap-3">
            <img src="/CatShare_logo.png" alt="" className="h-8 w-auto opacity-80" />
            <span className="font-semibold text-white/80">CatShare</span>
          </div>
          <nav
            className="flex w-full max-w-sm flex-col items-stretch gap-2 text-sm sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-end sm:gap-x-8 sm:gap-y-2"
            aria-label="Footer"
          >
            <a
              href={PLAY_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg hover:text-white transition sm:inline sm:py-1"
            >
              Google Play
            </a>
            <a href="#" className="inline-flex items-center justify-center rounded-lg hover:text-white transition sm:inline sm:py-1">
              Privacy
            </a>
            <a href="#" className="inline-flex items-center justify-center rounded-lg hover:text-white transition sm:inline sm:py-1">
              Terms
            </a>
          </nav>
        </div>
        <p className="mt-10 text-center text-xs text-white/30">
          © {new Date().getFullYear()} CatShare · BazelWings
        </p>
      </footer>
    </div>
  );
}
