import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { expect, it, vi } from "vitest";
import {
  DEMO_URL,
  DOWNLOAD_URL,
  LOGIN_URL,
} from "./components/landing/content";

const source = readFileSync("public/site-analytics.js", "utf8");
function load(
  path = "/",
  host = "www.catshare.app",
  store = new Map(),
  mode = "cookieless",
) {
  const buttons = {};
  const fetch = vi.fn(async () => ({ ok: true, text: () => mode }));
  const append = vi.fn();
  let click, visible;
  const storage = {
    getItem: (key) => store.get(key),
    setItem: (key, value) => store.set(key, value),
  };
  const window = {
    addEventListener: vi.fn(),
    dataLayer: [],
    IntersectionObserver: true,
  };
  const panel = { hidden: true, querySelector: (key) => (buttons[key] ??= {}) };
  const nodes = {
    "analytics-choice": panel,
    "analytics-settings": { focus: vi.fn(), setAttribute: vi.fn() },
    "analytics-status": { textContent: "" },
    pricing: {},
    "site-analytics": {
      dataset: {
        path,
        demo: DEMO_URL,
        login: LOGIN_URL,
        download: DOWNLOAD_URL,
      },
    },
  };
  runInNewContext(source, {
    URL,
    URLSearchParams,
    fetch,
    window,
    sessionStorage: storage,
    localStorage: storage,
    location: new URL(
      "https://" + host + path + "?email=private&utm_source=shop",
    ),
    document: {
      referrer: "https://www.google.com/search?q=private",
      getElementById: (key) => nodes[key],
      createElement: () => ({}),
      head: { append },
      addEventListener: (_, fn) => (click = fn),
    },
    IntersectionObserver: class {
      constructor(fn) {
        visible = fn;
      }
      observe() {}
      disconnect() {}
    },
    MutationObserver: class {
      observe() {}
      disconnect() {}
    },
  });
  return {
    append,
    fetch,
    panel,
    store,
    window,
    allow: () => buttons["[data-allow]"].onclick(),
    decline: () => buttons["[data-decline]"].onclick(),
    visitPricing: () =>
      visible([{ isIntersecting: true, target: { isConnected: true } }]),
    click: (href) =>
      click({ target: { closest: () => ({ href, closest: () => null }) } }),
    events: () =>
      window.dataLayer.filter((e) => e[0] === "event").map((e) => e[1]),
  };
}

it("uses denied storage before config, without prompting or persisting a visit", async () => {
  const page = load();
  await vi.waitFor(() => expect(page.append).toHaveBeenCalledTimes(1));
  expect(page.panel.hidden).toBe(true);
  expect(page.window.dataLayer[0][0]).toBe("consent");
  expect(page.window.dataLayer[0][2].analytics_storage).toBe("denied");
  expect(page.events()).toEqual(["page_view"]);
  page.click(DEMO_URL);
  expect(page.events()).toContain("launch_demo");
  expect(page.store.size).toBe(0);
});

it("keeps previews and explicit opt-outs out of GA", () => {
  expect(load("/", "example.vercel.app").append).not.toHaveBeenCalled();
  const page = load(
    "/",
    undefined,
    new Map([["catshare.website.analytics", "no"]]),
  );
  expect(page.append).not.toHaveBeenCalled();
  expect(page.events()).toEqual([]);
  page.allow();
  expect(page.append).toHaveBeenCalledTimes(1);
  page.decline();
  page.click(DEMO_URL);
  expect(page.events()).not.toContain("launch_demo");
});

it("distinguishes website visits and intent from app activity", () => {
  const page = load();
  page.allow();
  page.visitPricing();
  for (const url of [
    DEMO_URL,
    DOWNLOAD_URL,
    LOGIN_URL,
    "https://other.example",
  ])
    page.click(url);
  expect(page.events()).toEqual([
    "page_view",
    "website_visit",
    "view_pricing",
    "launch_demo",
    "download_app",
    "login_click",
  ]);
  expect(JSON.stringify(page.window.dataLayer)).not.toContain("private");
  expect(JSON.stringify(page.window.dataLayer)).toContain("utm_source=shop");
  const features = load("/features/", undefined, page.store);
  expect(features.events()).toEqual(["page_view", "view_features"]);
  expect(
    load("/quantity-step-ordering/", undefined, page.store).events(),
  ).toEqual(["page_view"]);
});

it("waits for opt-in outside the cookieless region and respects declines during lookup", async () => {
  const other = load("/", undefined, new Map(), "off");
  const declined = load();
  declined.decline();
  await new Promise((resolve) => setImmediate(resolve));
  expect(other.append).not.toHaveBeenCalled();
  expect(declined.append).not.toHaveBeenCalled();
  other.allow();
  expect(other.window.dataLayer[0][2].analytics_storage).toBe("granted");
  expect(load("/", undefined, declined.store).fetch).not.toHaveBeenCalled();
});
