import React, { useState } from "react";
import {
  Boxes,
  Warehouse,
  LayoutGrid,
  Layers,
  TableProperties,
  ArchiveRestore,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    id: "warehouse",
    label: "Warehouse",
    title: "Warehouse & stock maintenance",
    description:
      "Manage stock across inventory spaces, track quantities and view stock history.",
    Icon: Warehouse,
    visual: (
      <div className="inventory-visual stock-visual" aria-hidden="true">
        <div className="inventory-preview-head">
          <Boxes size={18} /> Warehouse <span>Sample</span>
        </div>
        <div className="stock-spaces">
          <div>
            <span>Main inventory</span>
            <strong>
              124 <small>units</small>
            </strong>
            <i>Retail catalogue</i>
          </div>
          <div>
            <span>Wholesale space</span>
            <strong>
              86 <small>units</small>
            </strong>
            <i>Wholesale catalogue</i>
          </div>
        </div>
        <div className="stock-footer">
          <CheckCircle2 size={16} /> Stock history <span>+ 24 units</span>
        </div>
      </div>
    ),
  },
  {
    id: "categories",
    label: "Categories",
    title: "Product categories",
    description:
      "Group products into photo categories for easier catalogue browsing.",
    Icon: LayoutGrid,
    visual: (
      <div className="inventory-visual" aria-hidden="true">
        <div className="inventory-preview-head">
          <LayoutGrid size={17} /> Categories <span>Sample</span>
        </div>
        <div className="inventory-categories">
          {[
            ["mugs", "Homeware"],
            ["audio", "Electronics"],
            ["beauty", "Beauty"],
          ].map(([image, label]) => (
            <div key={image}>
              <img
                src={"/images/thumb/" + image + ".webp"}
                loading="lazy"
                width="80"
                height="80"
                alt=""
              />
              <strong>{label}</strong>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "variants",
    label: "Variants",
    title: "Product variants",
    description:
      "Set sizes, colours, prices, images and stock for each variant.",
    Icon: Layers,
    visual: (
      <div className="inventory-visual" aria-hidden="true">
        <div className="inventory-preview-head">
          <Layers size={17} /> Cotton kurta <span>Sample</span>
        </div>
        <div className="variant-preview">
          <img
            src="/images/thumb/kurta.webp"
            width="80"
            height="80"
            loading="lazy"
            alt=""
          />
          <div>
            <strong>Size</strong>
            <div className="variant-chips">
              <b>S</b>
              <b className="selected">M</b>
              <b>L</b>
              <b>XL</b>
            </div>
            <span>₹899 · 12 in stock</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "bulk",
    label: "Bulk editor",
    title: "Advanced bulk editor",
    description: "Update prices, offers, stock and product details together.",
    Icon: TableProperties,
    visual: (
      <div className="inventory-visual" aria-hidden="true">
        <div className="inventory-preview-head">
          <TableProperties size={17} /> Bulk edit <span>Sample</span>
        </div>
        <div className="inventory-table">
          <div>
            <span>Product</span>
            <span>Price</span>
            <span>Status</span>
          </div>
          <div>
            <b>Mug set</b>
            <b>₹499</b>
            <i>In stock</i>
          </div>
          <div>
            <b>Spice pack</b>
            <b>₹249</b>
            <i>In stock</i>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "shelf",
    label: "Shelf",
    title: "Shelf",
    description: "Restore removed products or permanently delete them.",
    Icon: ArchiveRestore,
    visual: (
      <div className="inventory-visual" aria-hidden="true">
        <div className="inventory-preview-head">
          <ArchiveRestore size={17} /> Shelf <span>Sample</span>
        </div>
        <div className="shelf-preview">
          <img
            src="/images/thumb/stationery.webp"
            loading="lazy"
            width="58"
            height="58"
            alt=""
          />
          <div>
            <strong>Notebook pack</strong>
            <small>Removed product</small>
          </div>
          <b>
            Restore <ArrowUpRight size={13} />
          </b>
        </div>
      </div>
    ),
  },
] as const;

export function InventoryFeatures() {
  const [active, setActive] = useState(0);
  return (
    <section
      id="inventory"
      className="cs-section inventory-section"
      aria-labelledby="inventory-title"
    >
      <div className="cs-container">
        <div className="inventory-heading">
          <p className="cs-kicker">Product & inventory management</p>
          <h2 id="inventory-title">Stay organised. Sell smarter.</h2>
          <p>Everything you need to manage products and stock.</p>
        </div>
        <div className="inventory-showcase">
          <div
            className="inventory-switcher"
            role="group"
            aria-label="Explore inventory features"
          >
            {features.map(({ id, label, Icon }, index) => (
              <button
                key={id}
                type="button"
                aria-pressed={active === index}
                aria-controls={"inventory-panel-" + id}
                onClick={() => setActive(index)}
              >
                <Icon size={20} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <div className="inventory-stage">
            {features.map(({ id, title, description, visual }, index) => (
              <article
                key={id}
                id={"inventory-panel-" + id}
                className={
                  "inventory-panel" + (active === index ? " is-active" : "")
                }
                aria-hidden={active !== index}
              >
                <div className="inventory-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <div className="inventory-art">{visual}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
