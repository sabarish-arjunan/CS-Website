import {
  Store,
  PanelsTopLeft,
  ShoppingBag,
  ClipboardList,
  ReceiptText,
  Layers3,
  SlidersHorizontal,
  TableProperties,
  Globe2,
  Share2,
  Shirt,
  Smartphone,
  Wrench,
  Sparkles,
  Utensils,
  BriefcaseBusiness,
} from "lucide-react";

export const LOGIN_URL = "https://my.catshare.app/login";
export const DOWNLOAD_URL =
  "https://play.google.com/store/apps/details?id=com.catshare.official";

export const navigation = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#blog", label: "Blog" },
];

export const features = [
  {
    icon: Store,
    title: "Launch your online store",
    description:
      "Create a professional storefront, showcase products, accept payments and sell directly without writing code.",
  },
  {
    icon: PanelsTopLeft,
    title: "Create beautiful catalogs",
    description:
      "Add product images and details to automatically generate professional catalog cards in minutes.",
  },
  {
    icon: ShoppingBag,
    title: "Receive customer orders",
    description:
      "Collect structured orders from your online store, WhatsApp or shareable links.",
  },
  {
    icon: ClipboardList,
    title: "Manage every order",
    description:
      "See orders in one place, update their status, edit details and track requests.",
  },
  {
    icon: ReceiptText,
    title: "Send professional invoices",
    description:
      "Generate clean PDF invoices from catalog products and store orders, then share them via WhatsApp.",
  },
  {
    icon: Layers3,
    title: "Multiple catalogs & stores",
    description:
      "Run retail, wholesale, reseller and seasonal catalogs and multiple online stores from one app.",
  },
];

export const capabilities = [
  {
    icon: SlidersHorizontal,
    title: "Custom product fields",
    description:
      "Build catalogs around the way your business works. Add, edit or delete fields whenever you need.",
    points: ["Custom fields", "Editable anytime", "Adapt to your business"],
    image: "/images/custom-fields.webp",
    alt: "CatShare product field customization",
  },
  {
    icon: TableProperties,
    title: "Powerful bulk editing",
    description:
      "Manage large catalogs efficiently and update prices, stock and fields across multiple products at once.",
    points: [
      "Edit multiple products",
      "Quick updates",
      "Ideal for wholesalers",
    ],
    image: "/images/bulk-editor.webp",
    alt: "CatShare bulk product editor",
  },
  {
    icon: Globe2,
    title: "Multi-currency support",
    description:
      "Choose your preferred currency for consistent pricing in both local and international catalogs.",
    points: [
      "Multiple currencies",
      "Local and international sales",
      "Consistent pricing",
    ],
    image: "/images/currencies.webp",
    alt: "CatShare currency settings",
  },
  {
    icon: Share2,
    title: "Share the way you sell",
    description:
      "Put products in front of customers with images, PDFs, links or your own online store.",
    points: [
      "Product images",
      "PDF catalogs",
      "Shareable links",
      "Online store sharing",
    ],
    image: "/images/sharing.webp",
    alt: "CatShare catalog sharing options",
  },
];

export const industries = [
  { icon: Shirt, title: "Garments & fashion" },
  { icon: Smartphone, title: "Electronics & accessories" },
  { icon: Wrench, title: "Hardware & industrial" },
  { icon: Sparkles, title: "Beauty & personal care" },
  { icon: Utensils, title: "Food & services" },
  { icon: BriefcaseBusiness, title: "And more" },
];

export const audiences = [
  "Small & medium businesses",
  "Wholesalers & resellers",
  "Shop owners",
  "Online sellers",
  "Service providers",
  "Entrepreneurs",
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
