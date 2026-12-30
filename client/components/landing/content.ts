export const LOGIN_URL = "https://my.catshare.app/login";
export const DOWNLOAD_URL =
  "https://play.google.com/store/apps/details?id=com.catshare.official";

export const navigation = [
  { href: "#features", label: "Features" },

  { href: "#blog", label: "Seller guides" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQs" },
];

export const freeFeatures = [
  "Up to 50 products",
  "Up to 3 catalogues",
  "Product editing",
  "Basic bulk editor",
  "Basic themes",
  "1 PDF export per day",
  "1 shareable order link per day",
];

export const proFeatures = [
  "Unlimited products",
  "Unlimited catalogues",
  "Advanced bulk editor",
  "Watermark control",
  "Multiple product images",
  "Stock control",
  "Slab pricing",
  "Product variants",
  "Homepage builder",
  "Custom domain",
  "Payment integration",
  "Shipping integration",
  "Share as link",
  "Glass theme access",
  "Unlimited PDF exports & order links",
  "Email support",
];

export const comparison = [
  ["Product creation", "Up to 50", "Unlimited"],
  ["Catalogue creation", "Up to 3", "Unlimited"],
  ["Product images", "Limited", "Multiple images"],
  ["Slab pricing", "—", "Available"],
  ["Product variants", "—", "Available"],
  ["Watermark settings", "“Created using CatShare” (fixed)", "Full control"],
  ["Stock control", "—", "Available"],
  ["PDF generation (per day)", "1", "Unlimited"],
  ["Shareable order links (per day)", "1", "Unlimited"],
  ["Bulk editor", "Basic", "Advanced"],
  ["Homepage builder", "—", "Available"],
  ["Custom domain", "—", "Available"],
  ["Payment integration", "—", "Available"],
  ["Shipping integration", "—", "Available"],
  ["Share as link", "—", "Available"],
  ["Glass theme", "Locked", "Available"],
] as const;
