import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import Website from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import { comparison, DOWNLOAD_URL, LOGIN_URL, navigation } from "./content";

describe("CatShare landing page", () => {
  const markup = renderToStaticMarkup(<Website />);

  it("preserves the original section navigation", () => {
    for (const { href } of navigation) {
      expect(markup).toContain(`href="${href}"`);
      if (href.includes("#"))
        expect(markup).toContain(`id="${href.split("#")[1]}"`);
    }
  });

  it("keeps the existing login and Android download destinations", () => {
    expect(markup).toContain(`href="${LOGIN_URL}"`);
    expect(markup).toContain(`href="${DOWNLOAD_URL}"`);
    expect(markup).toContain('rel="noopener noreferrer"');
  });

  it("preserves pricing and every comparison row", () => {
    expect(markup).toContain("₹0");
    expect(markup).toContain("₹299");
    expect(comparison).toHaveLength(16);
    for (const [feature] of comparison) expect(markup).toContain(feature);
    expect(markup).toContain("View Pro on Android");
    expect(markup).toContain("Manage account");
  });

  it("identifies the business and links to product guides", () => {
    expect(markup).toContain("Catalogue + Share");
    expect(markup).toContain("WhatsApp");
    for (const slug of [
      "whatsapp-catalogue-maker",
      "online-store-builder-india",
      "wholesale-catalogue",
    ])
      expect(markup).toContain("/" + slug + "/");
  });

  it("explains direct payment verification and the supported providers", () => {
    for (const term of [
      "Razorpay",
      "Shiprocket",
      "CatShare cannot verify direct UPI payments",
      "cash on delivery",
      "/upi-payments-online-store/",
      "/shiprocket-delivery-tracking/",
    ])
      expect(markup).toContain(term);
  });
  it("provides a branded return-home link for unknown routes", () => {
    const notFound = renderToStaticMarkup(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    );
    expect(notFound).toContain("Page not found");
    expect(notFound).toContain("Return home");
    expect(notFound).toContain('href="/"');
  });
});

import { guides } from "./guides";
describe("Retail discovery", () => {
  const markup = renderToStaticMarkup(<Website />);
  it("links to every unique guide in the initial HTML", () => {
    expect(new Set(guides.map((g) => g.slug)).size).toBe(guides.length);
    for (const g of guides) expect(markup).toContain('href="/' + g.slug + '/"');
  });
  it("keeps titles and search descriptions distinct", () => {
    for (const field of ["title", "description"] as const)
      expect(new Set(guides.map((g) => g[field])).size).toBe(guides.length);
  });
  it("offers examples beyond clothing", () => {
    for (const category of [
      "Hardware",
      "Groceries",
      "Electronics",
      "Beauty",
      "Homeware",
      "Stationery",
      "Fashion",
    ])
      expect(markup).toContain(category);
  });
});
it("renders accessible feature controls, a single main heading and one active slide", () => {
  const html = renderToStaticMarkup(<Website />);
  expect(html.match(/<h1>/g)).toHaveLength(1);
  expect(html.match(/aria-roledescription="slide"/g)).toHaveLength(5);
  expect(html.match(/ inert=""/g)).toHaveLength(4);
  for (const label of [
    "Previous feature",
    "Catalogue",
    "WhatsApp",
    "Store",
    "Payments",
    "Delivery",
    "Next feature",
  ])
    expect(html).toContain('aria-label="' + label + '"');
});

it("keeps all inventory features discoverable without a duplicate demo CTA", () => {
  const html = renderToStaticMarkup(<Website />);
  expect(html).toContain('id="inventory"');
  for (const feature of [
    "Warehouse &amp; stock maintenance",
    "Product categories",
    "Product variants",
    "Advanced bulk editor",
    "Shelf",
  ]) {
    expect(html).toContain(feature);
  }
  expect(html).toContain("Restore removed products");
  const inventory = html.split('id="inventory"')[1].split("</section>")[0];
  expect(inventory).not.toContain("my.catshare.app/demo");
  expect(inventory.match(/aria-pressed="true"/g)).toHaveLength(1);
  expect(inventory.match(/aria-pressed="false"/g)).toHaveLength(4);
  const demoLinks = html.match(
    /<a[^>]*href="https:\/\/my\.catshare\.app\/demo"[^>]*>[\s\S]*?<\/a>/g,
  ) ?? [];
  expect(demoLinks.length).toBeGreaterThan(0);
  for (const link of demoLinks) {
    expect(link).toContain("Launch Demo");
    expect(link).toContain("lucide-rocket");
  }
  expect(html).not.toContain("Try Live Demo");
});
import Features, { topics, filterTopics } from "../../pages/Features";
it("links mobile, desktop and footer to a searchable, complete feature page", () => {
  const html = renderToStaticMarkup(<Features />);
  expect(
    renderToStaticMarkup(<Website />).match(/href="\/features\/"/g),
  ).toHaveLength(3);
  expect(html.match(/<dt>/g)).toHaveLength(
    topics.flatMap((t) => t.items).length,
  );
  for (const q of [
    "product history",
    "currency",
    "industry",
    "MOQ",
    "Shiprocket",
    "coupon",
    "UPI",
  ])
    expect(filterTopics(q).length).toBeGreaterThan(0);
  expect(
    filterTopics("Industry").flatMap((t) => t.items.map((row) => row[0])),
  ).toContain("Fashion & Apparel");
  expect(filterTopics("zzzz")).toHaveLength(0);
});
import { featureHref, featurePages } from "./featureLinks";
import { featureGuides } from "../../../scripts/featureGuides";
it("links every feature label to a unique section of a built guide", () => {
  const pages = [...guides, ...featureGuides].map((g) => g.slug);
  expect(new Set(pages).size).toBe(pages.length);
  const links = topics.flatMap((t) =>
    t.items.map(([name]) => featureHref(name)),
  );
  const html = renderToStaticMarkup(<Features />);
  expect(new Set(links).size).toBe(links.length);
  for (const link of links)
    expect(html).toContain('<dt><a href="' + link + '"');
  for (const slug of featurePages) expect(pages).toContain(slug);
  expect(featureHref("Quantity step")).toBe(
    "/quantity-step-ordering/#quantity-step",
  );
});
