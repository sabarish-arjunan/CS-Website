import React from "react";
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
import { DemoLink } from "./SiteHeader";

export function InventoryFeatures() {
  return (
    <section
      id="inventory"
      className="cs-section inventory-section"
      aria-labelledby="inventory-title"
    >
      <div className="cs-container">
        <p className="cs-kicker">Product & inventory management</p>
        <h2 id="inventory-title">Stay organised as your business grows.</h2>
        <p className="inventory-intro">
          Manage your warehouse, product categories, variants and bulk updates
          from CatShare. Keep your catalogue organised for retail, wholesale and
          online selling.
        </p>
        <div className="inventory-grid">
          <article className="inventory-card inventory-wide">
            <div className="inventory-copy">
              <span className="inventory-icon">
                <Warehouse size={23} aria-hidden="true" />
              </span>
              <h3>Warehouse & stock maintenance</h3>
              <p>
                Create separate inventory spaces, link catalogues to each space
                and adjust available quantities, including individual product
                variants. View stock history and identify stock held in
                inventories that are not linked to a catalogue.
              </p>
            </div>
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
          </article>
          <article className="inventory-card">
            <div className="inventory-copy">
              <span className="inventory-icon">
                <LayoutGrid size={23} aria-hidden="true" />
              </span>
              <h3>Product categories</h3>
              <p>
                Create, rename and reorder categories with photos. Assign your
                products to categories so collections are easier to find and
                browse.
              </p>
            </div>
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
                      src={"/images/" + image + ".webp"}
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
          </article>
          <article className="inventory-card">
            <div className="inventory-copy">
              <span className="inventory-icon">
                <Layers size={23} aria-hidden="true" />
              </span>
              <h3>Product variants</h3>
              <p>
                Offer choices such as size, colour or pack size. Set individual
                images, prices and stock availability for variant combinations.
              </p>
            </div>
            <div className="inventory-visual" aria-hidden="true">
              <div className="inventory-preview-head">
                <Layers size={17} /> Cotton kurta <span>Sample</span>
              </div>
              <div className="variant-preview">
                <img
                  src="/images/kurta.webp"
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
          </article>
          <article className="inventory-card">
            <div className="inventory-copy">
              <span className="inventory-icon">
                <TableProperties size={23} aria-hidden="true" />
              </span>
              <h3>Advanced bulk editor</h3>
              <p>
                Update multiple products in a table. Edit descriptions,
                categories, prices, offers and stock status without opening each
                product individually.
              </p>
            </div>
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
          </article>
          <article className="inventory-card">
            <div className="inventory-copy">
              <span className="inventory-icon">
                <ArchiveRestore size={23} aria-hidden="true" />
              </span>
              <h3>Shelf</h3>
              <p>
                Find products removed from your active catalogue in Shelf.
                Restore them when you need them again, or permanently delete
                items you no longer want to keep.
              </p>
            </div>
            <div className="inventory-visual" aria-hidden="true">
              <div className="inventory-preview-head">
                <ArchiveRestore size={17} /> Shelf <span>Sample</span>
              </div>
              <div className="shelf-preview">
                <img
                  src="/images/stationery.webp"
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
          </article>
        </div>
        <div className="inventory-cta">
          <p>See how CatShare can simplify your daily product management.</p>
          <DemoLink />
        </div>
      </div>
    </section>
  );
}
