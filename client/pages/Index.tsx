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
    "Share on WhatsApp",
    "Send a PDF catalogue, individual product images or a shareable order link. Customers can select products and quantities directly.",
  ],
  [
    Store,
    "Open an online store",
    "Build a storefront without coding. Run multiple stores, set your preferred currency and update prices or stock in bulk.",
  ],
  [
    ReceiptText,
    "Track orders and invoice",
    "Manage requests from your store and catalogues in one place. Edit order details, update the status and share PDF invoices on WhatsApp.",
  ],
] as const;
const faq = [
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
                Make a catalogue.
                <br />
                <em>Sell on WhatsApp.</em>
              </h1>
              <p>
                Turn product photos into a digital catalogue and an online
                store. Take orders and send PDF invoices from one app built for
                Indian businesses.
              </p>
              <div className="actions">
                <DownloadLink>
                  <FaGooglePlay />
                  Download free
                </DownloadLink>
                <a className="cs-button cs-button-outline" href={LOGIN_URL}>
                  Log in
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
          <h2>From product photo to paid order</h2>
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
        <section id="blog" className="guides cs-section">
          <div className="cs-container">
            <p className="cs-kicker">Seller guides</p>
            <h2>How do you want to sell?</h2>
            <div className="stories">
              {guides.map((g) => (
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
          <DownloadLink />
        </div>
      </footer>
    </div>
  );
}
