import React, { useState } from "react";
import { Images, ShoppingBag, Wallet, Truck, PlayCircle } from "lucide-react";

// Screens rendered from Saba-Labs/CatShare-UPGRADE 65c2a47 with fictional order data.
// CatalogueView, CheckoutBreakdown, store/Payments and ShipmentTrackingTimeline.
const screens = [
  {
    key: "share",
    icon: Images,
    label: "Share products",
    alt: "Share Selection menu with Images, PDF Doc, Link and Web Link",
    text: "Select products once. Send images on WhatsApp, export a PDF, create an order form or share a page of selected products from your live store.",
  },
  {
    key: "checkout",
    icon: ShoppingBag,
    label: "Review an order",
    alt: "Sample order for a ₹899 kurta with a ₹100 coupon and ₹50 delivery, totalling ₹849",
    text: "Set a minimum order value, add coupon codes and configure delivery charges. Buyers can see the discount, shipping cost and final amount before ordering.",
  },
  {
    key: "upi",
    icon: Wallet,
    label: "Receive payments",
    alt: "Store payment settings with Manual, UPI and Online gateway options",
    text: "Choose direct UPI or Razorpay for online payments. With direct UPI, your customer can scan a QR code or open a UPI app. You check the payment and confirm it in Orders.",
  },
  {
    key: "shipping",
    icon: Truck,
    label: "Track delivery",
    alt: "Sample Shiprocket tracking timeline with a parcel in transit",
    text: "Dispatch orders yourself or connect Shiprocket. Follow a shipment from pickup to delivery, with its courier, tracking number and latest status in the order details.",
  },
] as const;
export function StoreTour() {
  const [active, setActive] = useState(0);
  const screen = screens[active];
  return (
    <section
      id="tour"
      className="cs-section tour"
      aria-labelledby="tour-heading"
    >
      <div className="cs-container tour-layout">
        <div>
          <p className="cs-kicker">Inside CatShare</p>
          <h2 id="tour-heading">
            One simple interface, from sharing to delivery
          </h2>
          <div className="tour-options">
            {screens.map(({ icon: Icon, key, label, text }, index) => (
              <div className={index === active ? "chosen" : ""} key={key}>
                <button
                  aria-controls="tour-view"
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                  type="button"
                >
                  <Icon aria-hidden size={21} />
                  {label}
                </button>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <button
            className="watch"
            aria-controls="tour-view"
            aria-pressed={!screen}
            type="button"
            onClick={() => setActive(screens.length)}
          >
            <PlayCircle size={21} />
            Watch the 19-second tour
          </button>
        </div>
        <figure id="tour-view" aria-live="polite">
          {screen && (
            <p key={screen.key} className="tour-detail">
              {screen.text}
            </p>
          )}
          <div className="device">
            {screen ? (
              <img
                key={screen.key}
                width="800"
                height="1040"
                loading="lazy"
                src={"/images/" + screen.key + ".webp"}
                alt={screen.alt}
              />
            ) : (
              <video
                autoPlay
                controls
                playsInline
                muted
                aria-label="Silent CatShare tour showing sharing options, checkout, UPI settings and shipping"
                src="/images/catshare-tour.mp4"
              />
            )}
          </div>
          {screen && (
            <div className="tour-progress" aria-hidden="true">
              <span
                style={{ transform: "translateX(" + active * 100 + "%)" }}
              />
            </div>
          )}
          <figcaption>App preview with sample products and orders</figcaption>
        </figure>
      </div>
    </section>
  );
}
