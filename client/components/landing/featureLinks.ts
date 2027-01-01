// Use names instead of row positions so reordering the directory keeps links intact.
const destinations: Record<string, string[]> = {
  "industry-product-fields": [
    "Choose your industry",
    "Fashion & Apparel",
    "Lifestyle & Personal Care",
    "Home, Kitchen & Living",
    "Electronics & Accessories",
    "Hardware, Tools & Industrial",
    "Custom / General",
    "Field visibility",
    "Price units",
  ],
  "currency-settings": [
    "Choose a currency",
    "Custom currency",
    "Store defaults",
  ],
  "product-listings": [
    "Create a product",
    "Private notes",
    "Store description",
    "Product gallery",
    "Browse products",
    "Preview & duplicate",
  ],
  "product-change-history": ["Product history", "History entries", "Shelf"],
  "multiple-product-catalogues": [
    "Create catalogues",
    "Manage catalogues",
    "Product selection",
    "Catalogue-specific details",
  ],
  "product-categories": ["Categories", "Category photos", "Catalogue filters"],
  "product-variants": [
    "Manage Variants · Pro",
    "Option photos",
    "Product-specific groups",
    "Variant combinations",
    "Variant overrides",
  ],
  "quantity-step-ordering": ["Minimum order quantity (MOQ)", "Quantity step"],
  "wholesale-catalogue": ["Price & offer", "Slab pricing · Pro"],
  "bulk-product-editor": [
    "Bulk add from gallery",
    "Batch photo preparation",
    "Batch review",
    "Bulk Editor · Pro",
    "Bulk product details",
    "Bulk prices & availability",
    "Fill from Master",
  ],
  "warehouse-inventory-management": [
    "Inventory spaces",
    "Catalogue links",
    "Inventory search",
    "Adjust stock · Pro",
    "Availability",
    "Stock history",
    "Dead stock",
  ],
  "product-image-watermark": [
    "Product card themes",
    "Crop & focus",
    "Watermark",
    "Render images",
  ],
  "whatsapp-catalogue-maker": ["Quick share"],
  "pdf-catalogue-maker": ["PDF catalogue maker"],
  "whatsapp-order-link": ["Order link", "Buyer order form"],
  "product-sharing-app": ["Web Link"],
  "online-store-builder-india": [
    "Create your store",
    "Store access",
    "Shop navigation",
  ],
  "store-domain-seo": ["Custom domain · Pro", "Store SEO", "Announcement bar"],
  "store-theme-builder": [
    "Homepage Builder · Pro",
    "Theme Hub",
    "Builder media library",
    "Theme controls",
    "Header & menus",
    "Banners & carousels",
    "Sections & canvas",
    "Footer",
  ],
  "online-store-pages": [
    "Pages",
    "Store essentials",
    "Featured products",
    "Category showcase",
    "Collection pages",
    "Shop design",
    "Product pages",
  ],
  "checkout-settings": [
    "Checkout rules",
    "Delivery charges",
    "Taxes",
    "Customer details",
    "Policies & confirmation",
  ],
  "coupons-and-discounts": [
    "Automatic discounts",
    "Coupon codes",
    "Coupon limits",
  ],
  "upi-payments-online-store": [
    "Manual payments",
    "Direct UPI",
    "Razorpay · Pro",
    "Cash on delivery",
    "Payment details",
  ],
  "shiprocket-delivery-tracking": [
    "Manual delivery",
    "Shiprocket · Pro",
    "Shipment details",
    "Shipment changes",
    "Customer tracking link",
  ],
  "order-management": [
    "Order sources",
    "Manual orders",
    "Edit orders",
    "Order adjustments",
    "Order status",
  ],
  "invoice-app": ["Invoice details", "Invoices"],
  "sales-analytics": [
    "Store dashboard",
    "Order dashboard",
    "Sales trends",
    "Customer insights",
    "Top products",
  ],
  "seller-account": [
    "Live demo",
    "Account access",
    "Business profile",
    "WhatsApp number",
    "Appearance",
    "Free plan",
    "Pro membership",
  ],
  "sync-and-recovery": ["Sync & recovery", "Clear cache", "Help & feedback"],
};
export const featureId = (label: string) =>
  label
    .toLowerCase()
    .replace(/ · pro$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
export const featurePages = Object.keys(destinations);
const byName = new Map(
  Object.entries(destinations).flatMap(([slug, names]) =>
    names.map((name) => [name, slug] as const),
  ),
);
export function featureHref(label: string) {
  const slug = byName.get(label);
  if (!slug) throw new Error("Missing feature guide for " + label);
  return "/" + slug + "/#" + featureId(label);
}
