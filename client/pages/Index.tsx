import React from "react";
import { useState } from "react";
import {
  BookOpen,
  Store,
  ReceiptText,
  ShoppingBag,
  Check,
  Plus,
} from "lucide-react";
import { FaWhatsapp, FaGooglePlay } from "react-icons/fa";
import {
  Brand,
  DownloadLink,
  SiteHeader,
} from "@/components/landing/SiteHeader";
import { StoreTour } from "@/components/landing/StoreTour";
import { Pricing } from "@/components/landing/Pricing";
import { LOGIN_URL, navigation } from "@/components/landing/content";
import { guides } from "@/components/landing/guides";

const products = [
  ["kurta", "Cotton kurta", "899", "S · M · L · XL"],
  ["earrings", "Pearl jhumkas", "549", "Gold finish"],
  ["bag", "Indigo tote", "699", "Block print"],
];
function Catalogue() {
  const [selected, select] = useState(0);
  const [image, name, price, detail] = products[selected];
  return (
    <div className="catalogue">
      <img
        className="merchant"
        src="/images/seller.webp"
        alt="Indian boutique owner checking her phone beside a rail of colourful clothing"
        width="768"
        height="512"
      />
      <div className="sample">
        <div className="sample-head">
          <ShoppingBag size={17} /> Sample catalogue
        </div>
        <div className="products">
          {products.map(([key, label], index) => (
            <button
              type="button"
              key={key}
              onClick={() => select(index)}
              aria-label={label}
              aria-pressed={selected === index}
            >
              <img src={"/images/" + key + ".webp"} alt="" />
            </button>
          ))}
        </div>
        <div className="selection" aria-live="polite" key={image}>
          <div>
            <strong>{name}</strong>
            <small>{detail}</small>
          </div>
          <b>₹{price}</b>
        </div>
      </div>
    </div>
  );
}
const tools = [
  [
    BookOpen,
    "Make a digital catalogue",
    "Add product photos, prices and custom fields like fabric, size or pack quantity. Keep separate collections for retail and wholesale buyers.",
  ],
  [
    FaWhatsapp,
    "Share images or links",
    "Send product cards in a chat or share an order link that expires in 24 hours, 48 hours, 4 days or 7 days. Buyers choose products and quantities.",
  ],
  [
    Store,
    "Open an online store",
    "Build a storefront without coding. Design your homepage, connect a custom domain and share up to 30 selected products in one store link.",
  ],
  [
    ReceiptText,
    "Manage orders and sales",
    "Update orders and share PDF invoices on WhatsApp. See your top products, completed sales and average order value for a chosen date range.",
  ],
] as const;
const faq = [
  [
    "Can I receive UPI payments directly in my own account?",
    "Yes. In Store → Payments, select UPI and enter your UPI ID. Customers can scan a QR code or open their UPI app with the amount filled in. CatShare cannot verify direct UPI payments. Check your account and confirm receipt in Orders.",
  ],
  [
    "Which payment and delivery integrations does CatShare support?",
    "CatShare Pro supports Razorpay for online payments and Shiprocket for shipping and tracking. Connect your own provider accounts. You can also offer cash on delivery when enabled or arrange dispatch yourself.",
  ],
  [
    "What is the difference between Link and Web Link?",
    "Link opens an order form for a selected collection and can expire. Web Link takes customers to the selected products in your live online store, where they can browse and check out.",
  ],
  [
    "What does CatShare mean?",
    "CatShare stands for Catalogue + Share. It’s a digital catalogue maker and e-commerce app for retailers, wholesalers, resellers and small businesses.",
  ],
  [
    "Can I sell on WhatsApp without a website?",
    "Yes. Share a product catalogue as a PDF or send an order link in a WhatsApp chat. Buyers can select items and send their order without you building a separate website.",
  ],
  [
    "Can I create a catalogue for free?",
    "Yes. Add up to 50 products across three catalogues on the Free plan. You can export one PDF and create one shareable order link per day.",
  ],
  [
    "Does CatShare work for businesses outside fashion?",
    "Yes. Add custom details such as model numbers for electronics, dimensions for hardware or pack sizes for food and beauty products. Service providers can list packages and rates too.",
  ],
];
export default function Website() {
  return (
    <div className="cs-site" id="top">
      <a className="cs-skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="cs-container hero-layout">
            <div className="pitch">
              <p className="meaning">
                <BookOpen size={18} />
                CatShare = Catalogue + Share
              </p>
              <h1>
                Share a catalogue.
                <br />
                <em>Open your store.</em>
              </h1>
              <p>
                Send product images and order links on WhatsApp, or build your
                own online store. Receive UPI payments and track deliveries with
                CatShare.
              </p>
              <div className="actions">
                <DownloadLink>
                  <FaGooglePlay />
                  Download free
                </DownloadLink>
                <a className="cs-button cs-button-outline" href="#tour">
                  See the app
                </a>
              </div>
              <small>
                <Check size={16} /> Free for up to 50 products and 3 catalogues
              </small>
            </div>
            <Catalogue />
          </div>
        </section>
        <section id="features" className="cs-container cs-section">
          <p className="cs-kicker">How CatShare works</p>
          <h2>One catalogue, more ways to sell</h2>
          <div className="steps">
            {tools.map(([Icon, title, description]) => (
              <article key={title}>
                <Icon size={28} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <StoreTour />
        <section className="cs-container cs-section store-features" id="store">
          <p className="cs-kicker">Online store builder for India</p>
          <h2>Your storefront, your checkout</h2>
          <div className="store-columns">
            <article>
              <h3>Set up your shop</h3>
              <p>
                Organise collections, add sizes and colours, and set
                quantity-based prices for wholesale buyers. Use the Pro homepage
                builder and your own domain to give the shop your business
                identity.
              </p>
              <a href="/online-store-builder-india/">Build an online store</a>
            </article>
            <article>
              <h3>UPI, Razorpay and COD</h3>
              <p>
                Receive money at your UPI ID and confirm it manually, or connect
                Razorpay for UPI, cards and net banking. Enable cash on delivery
                for customers who pay when their parcel arrives.
              </p>
              <a href="/upi-payments-online-store/">Compare payment options</a>
            </article>
            <article>
              <h3>Shiprocket delivery</h3>
              <p>
                Connect your Shiprocket account to create shipments and get an
                airway bill (AWB) number. Check pickup details, estimated
                delivery and tracking updates without leaving the order.
              </p>
              <a href="/shiprocket-delivery-tracking/">
                Explore shipping and tracking
              </a>
            </article>
          </div>
        </section>
        <section id="blog" className="guides cs-section">
          <div className="cs-container">
            <p className="cs-kicker">Seller guides</p>
            <h2>How do you want to sell?</h2>
            <div className="stories">
              {guides.slice(0, 3).map((g) => (
                <a href={"/" + g.slug + "/"} key={g.slug}>
                  <img
                    src={"/images/" + g.image + ".webp"}
                    alt={g.alt}
                    loading="lazy"
                  />
                  <h3>{g.title}</h3>
                  <span>Read guide</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <Pricing />
        <section className="faq cs-container cs-section" id="faq">
          <h2>Common questions</h2>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={20} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="cs-container">
          <Brand />
          <nav aria-label="Footer">
            {navigation.map((n) => (
              <a href={n.href} key={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href={LOGIN_URL}>Log in</a>
          <DownloadLink />
        </div>
      </footer>
    </div>
  );
}
