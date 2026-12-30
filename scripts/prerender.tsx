import React from "react";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import Website from "../client/pages/Index";
import { guides } from "../client/components/landing/guides";
import { DOWNLOAD_URL, LOGIN_URL } from "../client/components/landing/content";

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
const site = {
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
  let html = template
    .replace("</head>", meta + "</head>")
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + body + "</div>",
    );
  if (path !== "/")
    html = html.replace(/<script type="module"[^>]*><\/script>/g, "");
  mkdirSync(output + path, { recursive: true });
  writeFileSync(output + path + "index.html", html);
}
render(
  "/",
  homeTitle,
  homeDescription,
  renderToString(<Website />),
  [site, app],
  "/images/catalogue-share.jpg",
);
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
          <a href="/#blog">Seller guides</a>
        </p>
        <h1>{guide.title}</h1>
        <p>{guide.description}</p>
        {["upi", "shipping"].includes(guide.image) ? (
          <img
            className="app-screen"
            src={image}
            width="800"
            height="1040"
            alt={guide.alt}
          />
        ) : (
          <img src={image} width="762" height="506" alt={guide.alt} />
        )}
        {guide.steps.map(([heading, copy]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{copy}</p>
          </section>
        ))}
        <div className="actions">
          <a className="cs-button cs-button-primary" href={DOWNLOAD_URL}>
            Download CatShare
          </a>
          <a className="cs-button cs-button-outline" href={LOGIN_URL}>
            Log in
          </a>
        </div>
        <nav>
          <a href="/#pricing">Compare plans</a>
          {guides
            .filter((g) => g !== guide)
            .map((g) => (
              <a key={g.slug} href={"/" + g.slug + "/"}>
                {g.title}
              </a>
            ))}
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
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        mainEntityOfPage: origin + path,
        about: { "@id": origin + "/#app" },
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
const paths = ["/", ...guides.map((g) => "/" + g.slug + "/")];
writeFileSync(
  output + "/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map((p) => "<url><loc>" + origin + p + "</loc></url>").join("\n") +
    "</urlset>",
);
