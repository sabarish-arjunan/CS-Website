import { featureGuides } from "./featureGuides";
import { Options, PackExample } from "./GuideSections";
import { featurePages } from "../client/components/landing/featureLinks";
import { DemoLink } from "../client/components/landing/SiteHeader";
import React from "react";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import Website from "../client/pages/Index";
import Features, { topics } from "../client/pages/Features";
import { guides } from "../client/components/landing/guides";
import { DEMO_URL, DOWNLOAD_URL, LOGIN_URL } from "../client/components/landing/content";

const origin = "https://www.catshare.app";
const output = "dist/spa";
const template = readFileSync(output + "/index.html", "utf8").replace(
  /<title>.*?<\/title>/s,
  "",
);
const homeTitle =
  "CatShare | Digital Catalogue Maker & Online Store Builder India";
const homeDescription =
  "CatShare means Catalogue + Share. Send product images and order links on WhatsApp, build an online store, receive UPI payments and track Shiprocket deliveries.";
const logo = origin + "/images/brand.webp";
const publisher = {
  "@type": "Organization",
  "@id": origin + "/#publisher",
  name: "CatShare",
  url: origin + "/",
  logo,
};
const site = {
  publisher: { "@id": publisher["@id"] },
  "@type": "WebSite",
  "@id": origin + "/#website",
  url: origin + "/",
  name: "CatShare",
  description: homeDescription,
  inLanguage: "en-IN",
};
const app = {
  "@type": "SoftwareApplication",
  name: "CatShare",
  description: homeDescription,
  publisher: { "@id": publisher["@id"] },
  applicationCategory: "BusinessApplication",
  operatingSystem: "Android",
  "@id": origin + "/#app",
  featureList: [
    "Product image sharing",
    "PDF catalogue maker",
    "WhatsApp order links",
    "Online store builder",
    "Direct UPI payments with seller verification",
    "Razorpay checkout",
    "Shiprocket delivery tracking",
    "PDF invoicing",
    "Sales analytics",
  ],
  downloadUrl: DOWNLOAD_URL,
  url: origin + "/",
  image: logo,
  offers: [
    {
      "@type": "Offer",
      name: "Free",
      price: 0,
      priceCurrency: "INR",
      url: origin + "/#pricing",
    },
  ],
};
function render(
  path: string,
  title: string,
  description: string,
  body: string,
  data: object[],
  image: string,
) {
  const url = origin + path;
  const meta = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:site_name" content="CatShare" />
      <meta property="og:type" content={path === "/" ? "website" : "article"} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={origin + image} />
      <meta name="twitter:card" content="summary_large_image" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": data,
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>,
  );
  const analytics = renderToStaticMarkup(
    <>
      <button hidden id="analytics-settings" aria-controls="analytics-choice" aria-expanded="false" type="button">Analytics settings</button>
      <aside hidden id="analytics-choice" aria-label="Analytics preferences">
        <p id="analytics-status" role="status" />
        <p>We use Google Analytics to measure page views and button clicks. Optional cookies help us recognise repeat visits.</p>
        <button type="button" data-decline="">Turn off analytics</button>
        <button type="button" data-allow="">Allow cookies</button>
        <button type="button" data-close="">Close</button>
      </aside>
      <script defer id="site-analytics" src="/site-analytics.js" data-path={path}
        data-demo={DEMO_URL} data-download={DOWNLOAD_URL} data-login={LOGIN_URL} />
    </>,
  );
  let html = template
    .replace("</body>", () => analytics + "</body>")
    .replace("</head>", meta + "</head>")
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + body + "</div>",
    );
  if (path !== "/" && path !== "/features/")
    html = html.replace(/<script type="module"[^>]*><\/script>/g, "");
  mkdirSync(output + path, { recursive: true });
  writeFileSync(output + path + "index.html", html);
}
render(
  "/",
  homeTitle,
  homeDescription,
  renderToString(<Website />),
  [site, app, publisher],
  "/images/shop.webp",
);
render(
  "/features/",
  "CatShare Features | Product History, Inventory & Online Stores",
  "Explore CatShare features for Indian retailers and resellers, from industry fields, currencies and product history to WhatsApp catalogues, UPI and shipping.",
  renderToString(<Features />),
  [
    publisher,
    site,
    {
      ...app,
      featureList: topics.flatMap((t) => t.items.map((row) => row[0])),
    },
    {
      "@type": "CollectionPage",
      name: "CatShare features",
      url: origin + "/features/",
      about: { "@id": origin + "/#app" },
    },
  ],
  "/images/shop.webp",
);
const related: Record<string, string[]> = {
  "product-sharing-app": ["pdf-catalogue-maker", "whatsapp-order-link"],
  "whatsapp-order-link": ["whatsapp-catalogue-maker", "invoice-app"],
  "whatsapp-catalogue-maker": ["product-sharing-app", "whatsapp-order-link"],
  "pdf-catalogue-maker": ["retail-catalogue-maker", "wholesale-catalogue"],
  "wholesale-catalogue": ["reseller-app", "invoice-app"],
  "reseller-app": ["wholesale-catalogue", "product-sharing-app"],
  "retail-catalogue-maker": ["pdf-catalogue-maker", "small-business-ecommerce"],
  "small-business-ecommerce": [
    "online-store-builder-india",
    "compare-ecommerce-platforms",
  ],
  "online-store-builder-india": [
    "compare-ecommerce-platforms",
    "upi-payments-online-store",
  ],
  "compare-ecommerce-platforms": [
    "online-store-builder-india",
    "product-sharing-app",
  ],
  "invoice-app": ["upi-payments-online-store", "shiprocket-delivery-tracking"],
  "upi-payments-online-store": ["invoice-app", "shiprocket-delivery-tracking"],
  "shiprocket-delivery-tracking": ["invoice-app", "online-store-builder-india"],
};
const allGuides = [...guides, ...featureGuides];
for (const slug of featurePages)
  if (!allGuides.some((g) => g.slug === slug))
    throw new Error("Unbuilt guide " + slug);
const nextGuides: Record<string, string[]> = {
  "quantity-step-ordering": ["wholesale-catalogue", "product-variants"],
  "industry-product-fields": ["product-listings", "currency-settings"],
  "currency-settings": ["industry-product-fields", "checkout-settings"],
  "product-listings": ["product-change-history", "product-image-watermark"],
  "product-change-history": [
    "warehouse-inventory-management",
    "bulk-product-editor",
  ],
  "multiple-product-catalogues": [
    "wholesale-catalogue",
    "warehouse-inventory-management",
  ],
  "product-categories": ["online-store-pages", "product-variants"],
  "product-variants": [
    "quantity-step-ordering",
    "warehouse-inventory-management",
  ],
  "bulk-product-editor": [
    "multiple-product-catalogues",
    "product-change-history",
  ],
  "warehouse-inventory-management": ["order-management", "sales-analytics"],
  "product-image-watermark": [
    "whatsapp-catalogue-maker",
    "pdf-catalogue-maker",
  ],
  "store-domain-seo": ["online-store-builder-india", "online-store-pages"],
  "store-theme-builder": ["online-store-pages", "store-domain-seo"],
  "online-store-pages": ["product-categories", "store-theme-builder"],
  "checkout-settings": ["coupons-and-discounts", "upi-payments-online-store"],
  "coupons-and-discounts": ["checkout-settings", "sales-analytics"],
  "order-management": ["invoice-app", "shiprocket-delivery-tracking"],
  "sales-analytics": ["warehouse-inventory-management", "order-management"],
  "seller-account": ["industry-product-fields", "sync-and-recovery"],
  "sync-and-recovery": ["product-change-history", "seller-account"],
};
for (const guide of featureGuides) {
  const path = "/" + guide.slug + "/";
  const image = "/images/" + guide.image + ".webp";
  const content = renderToStaticMarkup(
    <div className="cs-site field-guide">
      <header>
        <div className="cs-container">
          <a className="cs-brand" href="/">
            <img src="/images/brand.webp" width="36" height="36" alt="" />
            CatShare
          </a>
          <a href="/features/">All features</a>
        </div>
      </header>
      <main>
        <div className="field-lead">
          <div>
            <h1>{guide.title}</h1>
            <p>{guide.description}</p>
          </div>
          <img src={image} width="240" height="240" alt="" />
        </div>
        <Options slug={guide.slug} />
        {guide.slug === "quantity-step-ordering" && <PackExample />}
        {guide.steps.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        <div className="field-action">
          <DemoLink />
          <span>No signup or installation needed</span>
        </div>
        <nav aria-label="Related guides">
          {nextGuides[guide.slug].map((slug) => (
            <a key={slug} href={"/" + slug + "/"}>
              {allGuides.find((g) => g.slug === slug)!.title}
            </a>
          ))}
          <a href="/features/">Browse all CatShare features</a>
        </nav>
      </main>
    </div>,
  );
  render(
    path,
    guide.title + " | CatShare",
    guide.description,
    content,
    [
      publisher,
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        mainEntityOfPage: origin + path,
        image: origin + image,
        author: { "@id": publisher["@id"] },
        publisher: { "@id": publisher["@id"] },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: ["CatShare", "Features", guide.title].map(
          (name, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: origin + ["/", "/features/", path][i],
          }),
        ),
      },
    ],
    image,
  );
}
for (const guide of guides) {
  const path = "/" + guide.slug + "/";
  const image = "/images/" + guide.image + ".webp";
  const content = renderToStaticMarkup(
    <div className="cs-site">
      <main className="article">
        <a href="/" className="cs-brand">
          <img src="/images/brand.webp" alt="" width="40" height="40" />
          CatShare
        </a>
        <p className="cs-kicker">
          <a href="/#blog">Seller guides</a> ·{" "}
          <a href="/features/">All features</a>
        </p>
        <h1>{guide.title}</h1>
        <p>{guide.description}</p>
        {["upi", "shipping", "checkout"].includes(guide.image) ? (
          <img
            className="app-screen"
            src={image}
            width="800"
            height="1040"
            alt={guide.alt}
          />
        ) : (
          <img
            className={guide.image === "shop" ? "wide" : "square"}
            src={image}
            alt={guide.alt}
          />
        )}
        <Options slug={guide.slug} />
        {guide.slug === "wholesale-catalogue" && (
          <p>
            For full cartons,{" "}
            <a className="pack-link" href="/quantity-step-ordering/">
              set quantity steps and minimum order quantities
            </a>{" "}
            before sharing your price list.
          </p>
        )}
        {guide.steps.map(([heading, copy]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{copy}</p>
          </section>
        ))}
        {guide.slug === "compare-ecommerce-platforms" && (
          <section className="references">
            <h2>Official platform information</h2>
            <p>Independent comparison. Features and plans can change.</p>
            <a href="https://mydukaan.io/">Dukaan</a> ·{" "}
            <a href="https://www.shopify.com/in">Shopify India</a> ·{" "}
            <a href="https://quicksell.co/">QuickSell</a> ·{" "}
            <a href="/#pricing">CatShare plans</a>
          </section>
        )}
        <div className="actions">
          <a className="cs-button cs-button-primary" href={DOWNLOAD_URL}>
            Download CatShare
          </a>
          <a className="cs-button cs-button-outline" href={LOGIN_URL}>
            Log in
          </a>
        </div>
        <nav aria-label="More seller guides">
          <a href="/#pricing">Compare CatShare plans</a>
          {guides
            .filter((g) => related[guide.slug]?.includes(g.slug))
            .map((g) => (
              <a key={g.slug} href={"/" + g.slug + "/"}>
                {g.title}
              </a>
            ))}
          <a href="/#blog">Browse all seller guides →</a>
        </nav>
      </main>
    </div>,
  );
  render(
    path,
    guide.title + " | CatShare",
    guide.description,
    content,
    [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "CatShare",
            item: origin + "/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: guide.title,
            item: origin + path,
          },
        ],
      },
      publisher,
      {
        "@type": "Article",
        publisher: { "@id": publisher["@id"] },
        articleSection: "Seller guides",
        headline: guide.title,
        description: guide.description,
        mainEntityOfPage: origin + path,
        about: {
          "@id": origin + "/#app",
          "@type": "SoftwareApplication",
          name: "CatShare",
          url: origin + "/",
        },
        image: origin + image,
        inLanguage: "en-IN",
        author: {
          "@type": "Organization",
          name: "CatShare",
          url: origin + "/",
        },
      },
    ],
    image,
  );
}
const paths = ["/", "/features/", ...allGuides.map((g) => "/" + g.slug + "/")];
writeFileSync(
  output + "/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map((p) => "<url><loc>" + origin + p + "</loc></url>").join("\n") +
    "</urlset>",
);
