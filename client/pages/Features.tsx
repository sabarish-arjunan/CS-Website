import { featureHref } from "../components/landing/featureLinks";
import React, { useState } from "react";
import {
  Search,
  Plus,
  Coins,
  SlidersHorizontal,
  Package,
  Layers,
  Tags,
  Warehouse,
  Images,
  Share2,
  Store,
  Paintbrush,
  ShoppingBag,
  Wallet,
  Truck,
  ReceiptText,
  ChartColumn,
  UserRound,
  X,
} from "lucide-react";
import {
  SiteHeader,
  Brand,
  DemoLink,
  DownloadLink,
} from "../components/landing/SiteHeader";
import { navigation } from "../components/landing/content";

export const topics = [
  {
    title: "Industry templates & product fields",
    icon: SlidersHorizontal,
    group: "Setup",
    caption: "Industry presets, custom fields and units",
    items: [
      [
        "Choose your industry",
        "Start with an industry template, select the fields you need or skip setup. Switch templates later in Product Fields.",
      ],
      [
        "Fashion & Apparel",
        "Colour, package, age group, size, fabric, fit, design, sleeve, occasion and care instructions.",
      ],
      [
        "Lifestyle & Personal Care",
        "Variant or shade, volume or weight, skin or hair type, usage, ingredients, fragrance, shelf life, packaging, brand and safety notes.",
      ],
      [
        "Home, Kitchen & Living",
        "Material, dimensions, colour, capacity, pack count, room type, care, brand, weight and country of origin.",
      ],
      [
        "Electronics & Accessories",
        "Brand, warranty, rating, input and output, connectivity, dimensions, contents, certification, compatibility and instructions.",
      ],
      [
        "Hardware, Tools & Industrial",
        "Specification, material, type, quality, coating, usage, certification, brand, warranty and package.",
      ],
      [
        "Custom / General",
        "Choose Others for a custom setup. Add, rename, enable, disable or remove product fields and define unit options.",
      ],
      [
        "Field visibility",
        "Choose which details appear on shared images, PDFs, order links and your online store.",
      ],
      [
        "Price units",
        "Add, edit or delete units such as piece, box, kg or pallet for pricing.",
      ],
    ],
  },
  {
    title: "Currency settings",
    icon: Coins,
    group: "Setup",
    caption: "Default prices and custom currencies",
    items: [
      [
        "Choose a currency",
        "Set the default for product prices. Choose INR, USD, EUR, GBP, JPY, AUD, CAD, CHF, CNY, AED, SGD, HKD, MXN, BRL or ZAR.",
      ],
      [
        "Custom currency",
        "Enter a currency code and symbol, preview it and save. Individual products can use a different currency.",
      ],
    ],
  },
  {
    title: "Products & history",
    icon: Package,
    group: "Products",
    caption: "Photos, private notes and change history",
    items: [
      [
        "Create a product",
        "Add a photo, model name, subtitle, badge, categories and specifications. Review a draft before saving.",
      ],
      [
        "Product history",
        "Open History on an individual product to see when it was created or edited. Compare before and after values for product, catalogue, variant and bulk changes.",
      ],
      [
        "History entries",
        "Review up to 20 recent entries per product. Delete a single entry without removing the product.",
      ],
      [
        "Private notes",
        "Keep supplier details or internal reminders separate from the customer description.",
      ],
      [
        "Store description",
        "Format text with font sizes, bold, italic, underline, alignment, bullets, numbered lists and emoji. Undo or redo edits.",
      ],
      [
        "Product gallery",
        "Choose a primary photo, replace or remove images and add more on Pro. Add or remove a YouTube video link.",
      ],
      [
        "Browse products",
        "Search, clear a search, refresh, sort by original order or A–Z, and find in-stock or out-of-stock items.",
      ],
      [
        "Preview & duplicate",
        "Preview a product card, check catalogue versions, edit the item or duplicate it to create a similar listing.",
      ],
      [
        "Shelf",
        "Move one or multiple products off sale. Search shelved products, restore an item, permanently delete an item or clear the entire Shelf.",
      ],
    ],
  },
  {
    title: "Catalogues & categories",
    icon: Layers,
    group: "Products",
    caption: "Collections, cover images and filters",
    items: [
      [
        "Create catalogues",
        "Keep retail, wholesale and reseller collections separate. Set a name, description and hero image.",
      ],
      [
        "Manage catalogues",
        "View product counts and inventory links. Edit, rename or delete catalogues and identify the default catalogue.",
      ],
      [
        "Product selection",
        "Search for products to add, update a catalogue selection or toggle a product across catalogues.",
      ],
      [
        "Catalogue-specific details",
        "Use Fill Fields and Fill Price to copy values, then adjust the information and pricing for each buyer group.",
      ],
      [
        "Categories",
        "Create a category while editing a product or in Manage Categories. Name, rename, drag to reorder or delete it.",
      ],
      [
        "Category photos",
        "Use a device photo or search products for a category cover. Change or remove the photo later.",
      ],
      [
        "Catalogue filters",
        "Search and filter by category or stock, select products together and mark them in or out of stock.",
      ],
    ],
  },
  {
    title: "Variants & pricing",
    icon: Tags,
    group: "Products",
    caption: "Options, offers and wholesale tiers",
    items: [
      [
        "Manage Variants · Pro",
        "Create reusable groups such as size, colour or style. Search groups, edit templates, add options in batches and manage archived groups.",
      ],
      [
        "Option photos",
        "Give options their own photos so buyers can recognise styles. Use Shop by Variant in the store builder.",
      ],
      [
        "Product-specific groups",
        "Add a group for one product or use a linked group. Deselect a shared option for just that product.",
      ],
      [
        "Variant combinations",
        "Combine options such as Blue + M. Use the base product image or add and remove combination photos.",
      ],
      [
        "Variant overrides",
        "Set price, offer, stock, minimum quantity, order step and volume tiers for a combination in each catalogue.",
      ],
      [
        "Price & offer",
        "Show a regular price and a lower offer price with the relevant selling unit.",
      ],
      [
        "Minimum order quantity (MOQ)",
        "Set the fewest units a buyer can order for a product or variant.",
      ],
      [
        "Quantity step",
        "Sell in packs or multiples. A step of six allows quantities of 6, 12, 18 and so on.",
      ],
      [
        "Slab pricing · Pro",
        "Set quantity-based price tiers so wholesale buyers get a different unit price at higher volumes.",
      ],
    ],
  },
  {
    title: "Bulk import & editing",
    icon: Images,
    group: "Products",
    caption: "Gallery imports and spreadsheet-style edits",
    items: [
      [
        "Bulk add from gallery",
        "Turn up to 100 photos per batch into separate products, within your plan limit. Review names based on filenames and rename before creating.",
      ],
      [
        "Batch photo preparation",
        "Choose the default card colour or a custom background. Zoom, adjust focus and crop each image to square or 3:4 portrait.",
      ],
      [
        "Batch review",
        "Check products to create, manual crops and remaining slots. Open the Bulk Editor after creation.",
      ],
      [
        "Bulk Editor · Pro",
        "Choose a catalogue or selection and the fields to edit in a table. Add missing products or change the displayed fields.",
      ],
      [
        "Bulk product details",
        "Update names, subtitles, private notes, descriptions, badges, categories, custom fields and store descriptions.",
      ],
      [
        "Bulk prices & availability",
        "Change prices, offers, stock status, quantity steps and minimum order quantities across products.",
      ],
      [
        "Fill from Master",
        "Copy a field from the master catalogue across the selected products. Save and regenerate share images now or later.",
      ],
    ],
  },
  {
    title: "Warehouse & stock",
    icon: Warehouse,
    group: "Products",
    caption: "Inventory spaces, quantities and stock history",
    items: [
      [
        "Inventory spaces",
        "Create and name stock locations, review linked catalogues and product counts, rename spaces or delete an inventory.",
      ],
      [
        "Catalogue links",
        "Connect multiple catalogues to the same stock pool or keep quantities separate. Unlinked catalogues do not deduct stock from an inventory.",
      ],
      [
        "Inventory search",
        "Search products within a space and compare currently available units with the new total as you adjust stock.",
      ],
      [
        "Adjust stock · Pro",
        "Check available quantities and update stock by product or by variant in a linked catalogue.",
      ],
      [
        "Availability",
        "Mark items in stock or out of stock. Choose whether sold-out items appear in the store.",
      ],
      [
        "Stock history",
        "Review recent stock adjustments and order deductions by inventory. Product History records edits to individual listings separately.",
      ],
      [
        "Dead stock",
        "Find units sitting in inventory spaces that have no linked catalogue.",
      ],
    ],
  },
  {
    title: "Images, PDFs & sharing",
    icon: Share2,
    group: "Selling",
    caption: "Product cards, watermarks and order links",
    items: [
      [
        "Product card themes",
        "Use Classic or choose Glass on Pro. Preview a card, pick a suggested background or customise hue, saturation, brightness and hex colour.",
      ],
      [
        "Crop & focus",
        "Frame an individual product photo as a square or portrait and adjust its crop.",
      ],
      [
        "Watermark",
        "Free cards use the CatShare watermark. On Pro, edit the text, preview it, reset it or choose one of nine positions.",
      ],
      [
        "Render images",
        "Regenerate product cards after changing fields, themes or watermarks. Check estimated time and progress.",
      ],
      [
        "Quick share",
        "Select products once and send rendered images through WhatsApp or other supported sharing apps.",
      ],
      [
        "PDF catalogue maker",
        "Generate a customer-ready PDF from selected products with prices, visible fields and business details. Share or download the file.",
      ],
      [
        "Order link",
        "Share a web order form with your WhatsApp contact. Choose an expiry of 24 hours, 48 hours, 4 days or 7 days.",
      ],
      [
        "Web Link",
        "Share a page of up to 30 selected products from your live store. Send a direct product link for a single item.",
      ],
      [
        "Buyer order form",
        "Search items, filter categories, open product details, select options and quantities, check the subtotal and review the order.",
      ],
    ],
  },
  {
    title: "Online store & domain",
    icon: Store,
    group: "Selling",
    caption: "Store settings, domains and SEO",
    items: [
      [
        "Create your store",
        "Choose the catalogue to publish, set a store slug, check availability or generate suggestions. Copy your CatShare URL or open the store.",
      ],
      [
        "Store access",
        "Switch the store live, pause it, use maintenance mode, protect it with a password or permanently delete it.",
      ],
      [
        "Store defaults",
        "Set customer WhatsApp contact, store currency and default language. Language preferences include Hindi, English, Spanish, French, German, Italian, Portuguese, Japanese, Chinese and Arabic.",
      ],
      [
        "Custom domain · Pro",
        "Add, reconnect or remove your own domain. Follow DNS setup instructions and check verification and SSL status.",
      ],
      [
        "Store SEO",
        "Write a meta title, description and keywords, set an Open Graph preview image and add a Google Search Console verification token.",
      ],
      [
        "Announcement bar",
        "Turn on a promotion or delivery message, edit the text and add an optional destination link.",
      ],
      [
        "Shop navigation",
        "Customers can search, browse categories and collections, inspect photos, select variants and review cart items and subtotal before checkout.",
      ],
    ],
  },
  {
    title: "Website builder & themes",
    icon: Paintbrush,
    group: "Selling",
    caption: "Layouts, pages and design tools",
    items: [
      [
        "Homepage Builder · Pro",
        "Start with a theme or design your own. Preview desktop, tablet and mobile layouts, undo or redo edits, save a draft, publish and view the live site.",
      ],
      [
        "Theme Hub",
        "Browse themes by style or business type, start from blank or use Cook a theme to combine headers, footers, buttons, product cards and category tiles.",
      ],
      [
        "Builder media library",
        "Upload or drag in photos, reuse them across sections, copy image URLs and remove files from your library.",
      ],
      [
        "Theme controls",
        "Change fonts, primary, accent, background and text colours. Choose button fills, shadows and corners or restore the original layout.",
      ],
      [
        "Header & menus",
        "Choose a header layout, logo size, brand position, tagline and intro. Add links, dropdowns, a shop shortcut, search and cart. Adjust borders, spacing, tint, blur and transparency by layout.",
      ],
      [
        "Pages",
        "Add, duplicate, rename, reorder or remove pages. Set web addresses, link pages with buttons and place links in header or footer menus.",
      ],
      [
        "Store essentials",
        "Start with contact, shipping, returns, refunds, cancellations, tracking, payments, FAQs, terms and privacy templates. Review them before publishing.",
      ],
      [
        "Banners & carousels",
        "Add linked slides and banners. Pick image ratio, height, overlay, fade or slide motion, autoplay interval, dots and arrows.",
      ],
      [
        "Sections & canvas",
        "Arrange text, images, buttons, columns, content grids, dividers, embeds, FAQs and testimonials. Position layers and adjust spacing, alignment, backgrounds, shadows and animation.",
      ],
      [
        "Featured products",
        "Pick catalogue products for a grid or carousel. Set card size, product count, heading, price and description visibility.",
      ],
      [
        "Category showcase",
        "Choose a grid or scroll row. Set tile size, shape, crop, label placement, spacing and navigation.",
      ],
      [
        "Collection pages",
        "Show categories, price, availability and sorting. Order products by newest, oldest, price, alphabetically or shuffled.",
      ],
      [
        "Shop design",
        "Choose desktop and mobile columns, image shape, crop, spacing, subtitle, sale badge and wishlist visibility. Style and position the add-to-cart button.",
      ],
      [
        "Product pages",
        "Choose clean, soft or framed images and boxed or plain details. Set the number of suggested products and show them in a grid, list or carousel.",
      ],
      [
        "Footer",
        "Pick a layout and width. Set the tagline, open badge, contact information, social links and grouped link columns.",
      ],
    ],
  },
  {
    title: "Checkout, taxes & coupons",
    icon: ShoppingBag,
    group: "Selling",
    caption: "Discounts, shipping fees and gift notes",
    items: [
      [
        "Checkout rules",
        "Set a minimum order value and choose whether to show customers a price breakdown.",
      ],
      [
        "Delivery charges",
        "Add shipping, packing and cash-on-delivery fees. Offer free shipping above a chosen order value.",
      ],
      [
        "Taxes",
        "Set GST, VAT or other tax rules. Choose flat amounts or percentages and calculate on the subtotal, after discounts or after shipping.",
      ],
      [
        "Automatic discounts",
        "Apply qualifying discounts without a code. Set minimum or maximum order values, a discount cap and prepaid or COD conditions.",
      ],
      [
        "Coupon codes",
        "Enable coupon entry. Target the whole cart, selected categories or individual products with a fixed or percentage discount.",
      ],
      [
        "Coupon limits",
        "Set expiry, total redemptions and once-per-customer use. Review expired rules and save changes.",
      ],
      [
        "Customer details",
        "Collect buyer name, WhatsApp number and delivery address. Configure address validation, gift messages, order notes and their prompts.",
      ],
      [
        "Policies & confirmation",
        "Link customer policies at checkout. Customise the confirmation title, message and order summary.",
      ],
    ],
  },
  {
    title: "Payments & UPI",
    icon: Wallet,
    group: "Orders",
    caption: "Payment status, Razorpay and cash on delivery",
    items: [
      [
        "Manual payments",
        "Arrange payment directly with buyers and track payment status on the order.",
      ],
      [
        "Direct UPI",
        "Enter your UPI ID. Buyers can scan a QR code or open a UPI app and report payment. Check your account before confirming receipt in Orders.",
      ],
      [
        "Razorpay · Pro",
        "Connect, manage or disconnect your online gateway. Offer supported methods such as UPI, cards and net banking.",
      ],
      [
        "Cash on delivery",
        "Let buyers pay on delivery and apply COD-specific charges when needed.",
      ],
      [
        "Payment details",
        "Check reported, pending, paid, failed, cancelled or refunded status where applicable. Review transaction ID, gateway order, method and payment time.",
      ],
    ],
  },
  {
    title: "Shipping & tracking",
    icon: Truck,
    group: "Orders",
    caption: "Shiprocket, dispatch and delivery updates",
    items: [
      [
        "Manual delivery",
        "Handle dispatch yourself and update the order as it moves from processing to shipped and completed.",
      ],
      [
        "Shiprocket · Pro",
        "Connect, manage or disconnect Shiprocket. Check the shipping address and create a shipment with an airway bill (AWB).",
      ],
      [
        "Shipment details",
        "View courier, shipment ID, tracking number, pickup, estimated delivery, latest update and tracking timeline. Copy identifiers or open package tracking.",
      ],
      [
        "Shipment changes",
        "Cancel an eligible shipment or create a new AWB when available.",
      ],
      [
        "Customer tracking link",
        "Copy or share an order tracking link. Buyers can review status, payment and totals, and edit or cancel eligible pending orders before seller confirmation.",
      ],
    ],
  },
  {
    title: "Orders & invoices",
    icon: ReceiptText,
    group: "Orders",
    caption: "Manual orders, adjustments and bills",
    items: [
      [
        "Order sources",
        "Manage orders from links, your store and manual entry. Search, refresh and filter by source, catalogue or status.",
      ],
      [
        "Manual orders",
        "Find products by name or category, select quantities and record the customer’s name and WhatsApp number.",
      ],
      [
        "Edit orders",
        "Update the customer or address, add or remove items, change prices and quantities, drag rows to reorder and review notes.",
      ],
      [
        "Order adjustments",
        "Apply fixed or percentage discounts and extra charges, edit labels and round off the total.",
      ],
      [
        "Order status",
        "Move orders through pending, processing, shipped, completed or cancelled. Delete an order when needed.",
      ],
      [
        "Invoice details",
        "Generate a numbered, dated PDF with your business profile, customer name, product quantities, units, prices and total.",
      ],
      [
        "Invoices",
        "Send a bill on WhatsApp, open a PDF, share plain text, or download and share an invoice image.",
      ],
    ],
  },
  {
    title: "Sales & analytics",
    icon: ChartColumn,
    group: "Orders",
    caption: "Revenue, customers and top products",
    items: [
      [
        "Store dashboard",
        "Check published products, today’s orders and revenue, orders awaiting fulfilment and recent activity.",
      ],
      [
        "Order dashboard",
        "Review completed revenue, average order value and open orders by status, source or catalogue. Choose today, 7 or 30 days, this month, all time or custom dates and save a default.",
      ],
      [
        "Sales trends",
        "Explore week, month, year or lifetime charts. Review total and completed orders, revenue, average order value, items sold and prior-period changes where available.",
      ],
      [
        "Customer insights",
        "Check unique and returning customers, payment methods, order sources and fulfilment status including shipped and cancelled orders.",
      ],
      [
        "Top products",
        "Compare the quantity sold and revenue for best-selling products.",
      ],
    ],
  },
  {
    title: "Account, plans & support",
    icon: UserRound,
    group: "Setup",
    caption: "Business profile, billing and help",
    items: [
      [
        "Live demo",
        "Explore a sample business in the browser before signup or installation.",
      ],
      [
        "Account access",
        "Sign up or log in with Google or email. Confirm your email, reset a forgotten password, sign out or delete your account.",
      ],
      [
        "Business profile",
        "Set a logo, business name, address, email, phone, website, tagline, full description and Instagram, Facebook and X links for customer-facing material.",
      ],
      [
        "WhatsApp number",
        "Choose the country code and enter your contact number for sharing and buyer enquiries.",
      ],
      [
        "Appearance",
        "Switch between light and dark mode. The app saves your preference.",
      ],
      [
        "Sync & recovery",
        "Check connection and sync status. If unconfirmed changes appear, download the device copies for comparison or clear them from the device.",
      ],
      [
        "Clear cache",
        "Remove cached rendered product images to free up space.",
      ],
      [
        "Free plan",
        "Create up to 50 products and 3 catalogues, with one image per product, one PDF and one shareable order link per day.",
      ],
      [
        "Pro membership",
        "Compare monthly and yearly plans, review trial or renewal details, refresh plan status and manage billing. Pro removes product, catalogue, PDF and order-link limits.",
      ],
      [
        "Help & feedback",
        "Open the tutorial, send feedback or contact support. Review the privacy policy and terms from the app menu.",
      ],
    ],
  },
];

export function filterTopics(query: string) {
  const words = query.toLowerCase().trim().split(/\s+/);
  return topics
    .map((t) => ({
      ...t,
      items: t.items.filter((row) =>
        words.every(
          (word) =>
            row.join(" ").toLowerCase().includes(word) ||
            (words.length === 1 && t.title.toLowerCase().includes(word)),
        ),
      ),
    }))
    .filter((t) => t.items.length);
}
export default function Features() {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string[]>([]);
  const [group, setGroup] = useState("All");
  const results = filterTopics(query).filter(
    (t) => group === "All" || t.group === group,
  );
  const searching = !!query.trim();
  const allOpen = results.every((t) => expanded.includes(t.title));
  function search(value: string) {
    setQuery(value);
    setGroup("All");
    setExpanded(value.trim() ? topics.map((t) => t.title) : []);
  }
  return (
    <div className="cs-site feature-book" id="top">
      <a className="cs-skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <div className="book-intro">
          <div className="cs-container">
            <div className="book-copy">
              <h1>
                CatShare <span>features</span>
              </h1>
              <p>
                Explore the tools for your catalogue, stock and online store.
              </p>
              <div className="book-search">
                <Search aria-hidden="true" />
                <input
                  aria-label="Search CatShare features"
                  placeholder="Search all features"
                  type="text"
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
                {query && (
                  <button aria-label="Clear search" onClick={() => search("")}>
                    <X />
                  </button>
                )}
              </div>
              <div className="book-shortcuts">
                {["Product history", "Currency", "Industry", "UPI"].map((s) => (
                  <button
                    key={s}
                    aria-pressed={query === s}
                    onClick={() => search(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="book-art" aria-hidden="true">
              {["mugs", "audio", "beauty"].map((image) => (
                <div key={image}>
                  <img
                    src={"/images/" + image + ".webp"}
                    alt=""
                    width="200"
                    height="240"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="cs-container book-list">
          <div
            className="book-groups"
            role="group"
            aria-label="Filter by topic"
          >
            {["All", "Setup", "Products", "Selling", "Orders"].map((g) => (
              <button
                type="button"
                key={g}
                aria-pressed={group === g}
                onClick={() => {
                  search("");
                  setGroup(g);
                }}
              >
                {g === "All" ? "All features" : g}
              </button>
            ))}
          </div>
          <div className="book-controls">
            <span role="status">
              {searching
                ? results.reduce((n, t) => n + t.items.length, 0) +
                  " matching options"
                : results.length +
                  " topics · " +
                  results.reduce((n, t) => n + t.items.length, 0) +
                  " options"}
            </span>
            {!!results.length && (
              <button
                onClick={() =>
                  setExpanded(allOpen ? [] : results.map((t) => t.title))
                }
              >
                {allOpen ? "Collapse all" : "Expand all"}
              </button>
            )}
          </div>
          {!results.length && (
            <p>
              Try a shorter search or{" "}
              <button onClick={() => search("")}>show all features</button>.
            </p>
          )}
          {results.map(
            ({ title, icon: Icon, items, caption, group: section }) => (
              <details
                data-group={section}
                key={title}
                open={expanded.includes(title)}
              >
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    setExpanded((prev) =>
                      prev.includes(title)
                        ? prev.filter((t) => t !== title)
                        : [...prev, title],
                    );
                  }}
                >
                  <span className="book-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h2>
                    {title}
                    <span>{caption}</span>
                  </h2>
                  <small>
                    {items.length} {items.length === 1 ? "option" : "options"}
                  </small>
                  <Plus className="book-toggle" aria-hidden="true" />
                </summary>
                <dl>
                  {items.map(([label, desc]) => (
                    <div key={label}>
                      <dt>
                        <a href={featureHref(label)}>{label}</a>
                      </dt>
                      <dd>{desc}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ),
          )}
          <p className="book-note">
            Some features require Pro or a connected provider.{" "}
            <a href="/#pricing">Compare plans</a>
          </p>
        </div>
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
          <DemoLink />
          <DownloadLink />
        </div>
      </footer>
    </div>
  );
}
