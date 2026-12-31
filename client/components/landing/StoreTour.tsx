import React, { useState, useRef } from "react";
import {
  Images,
  ShoppingBag,
  Wallet,
  Truck,
  PlayCircle,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

// Screens rendered from Saba-Labs/CatShare-UPGRADE 65c2a47 with fictional order data.
// CatalogueView, CheckoutBreakdown, store/Payments and ShipmentTrackingTimeline.
const screens = [
  {
    key: "share",
    icon: Images,
    label: "Share",
    alt: "Share Selection menu with Images, PDF Doc, Link and Web Link",
    text: "Select products once. Send photos on WhatsApp, export a PDF, create an order form or share a store link.",
  },
  {
    key: "checkout",
    icon: ShoppingBag,
    label: "Orders",
    alt: "Sample order for a ₹899 kurta with a ₹100 coupon and ₹50 delivery, totalling ₹849",
    text: "Set a minimum order, coupons and delivery fees. Buyers see the full breakdown before checkout.",
  },
  {
    key: "upi",
    icon: Wallet,
    label: "Payments",
    alt: "Store payment settings with Manual, UPI and Online gateway options",
    text: "Accept Razorpay or direct UPI. For UPI, buyers scan a QR or open their app. Verify the payment yourself, then confirm it in Orders.",
  },
  {
    key: "shipping",
    icon: Truck,
    label: "Delivery",
    alt: "Sample Shiprocket tracking timeline with a parcel in transit",
    text: "Ship orders yourself or connect Shiprocket. Check the courier, tracking number and delivery status in each order.",
  },
] as const;
export function StoreTour() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const start = useRef<{ clientX: number; clientY: number } | null>(null);
  const screen = screens[active];
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const target = useRef(0);
  const [failed, setFailed] = useState(false);

  async function select(index: number) {
    const next = (index + screens.length) % screens.length;
    target.current = next;
    setFailed(false);
    const image = images.current[next];
    if (!image) return;
    // Keep the last complete frame until the latest requested image can paint.
    try {
      if (image.decode) await image.decode();
    } catch {
      if (target.current === next) {
        target.current = active;
        setFailed(true);
      }
      return;
    }
    if (target.current !== next) return;
    setPlaying(false);
    setActive(next);
  }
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
            From sharing to <span>delivery</span>
          </h2>
        </div>
        <div
          className="tour-options"
          role="group"
          aria-label="Explore app screens"
        >
          <span
            aria-hidden
            style={{
              transform: "translateX(" + active * 100 + "%)",
              opacity: playing ? 0 : 1,
            }}
          />
          {screens.map(({ key, icon: Icon, label }, i) => (
            <button
              key={key}
              type="button"
              aria-controls="tour-view"
              aria-pressed={!playing && active === i}
              onClick={() => select(i)}
            >
              <Icon size={21} aria-hidden />
              {label}
            </button>
          ))}
        </div>
        <figure id="tour-view">
          <div className="tour-stage">
            <button
              aria-label="Previous screen"
              type="button"
              onClick={() => select(target.current - 1)}
            >
              <ChevronLeft />
            </button>
            <div
              className="device"
              onTouchStart={(e) => {
                start.current =
                  !playing && e.touches.length === 1 ? e.touches[0] : null;
              }}
              onTouchEnd={(e) => {
                const from = start.current;
                start.current = null;
                if (!from) return;
                const to = e.changedTouches[0];
                const dx = to.clientX - from.clientX;
                if (
                  Math.abs(dx) >
                  Math.max(38, Math.abs(to.clientY - from.clientY) * 1.5)
                )
                  select(target.current + (dx < 0 ? 1 : -1));
              }}
            >
              {screens.map(({ key, alt }, i) => (
                <img
                  key={key}
                  ref={(node) => {
                    images.current[i] = node;
                  }}
                  width="800"
                  height="1040"
                  loading="lazy"
                  src={"/images/" + key + ".webp"}
                  alt={alt}
                  aria-hidden={playing || i !== active}
                  className={i === active ? "current" : undefined}
                />
              ))}
              {playing && (
                <video
                  autoPlay
                  controls
                  playsInline
                  muted
                  onEnded={() => setPlaying(false)}
                  aria-label="Silent CatShare tour showing sharing options, checkout, UPI settings and shipping"
                  src="/images/catshare-tour.mp4"
                />
              )}
            </div>
            <button
              aria-label="Next screen"
              type="button"
              onClick={() => select(target.current + 1)}
            >
              <ChevronRight />
            </button>
          </div>
          <figcaption>
            {playing ? "Video" : active + 1 + " / " + screens.length} · Sample
            store
          </figcaption>
        </figure>
        <div className="tour-captions" aria-live="polite" aria-atomic="true">
          {screens.map((item) => (
            <p
              key={"size-" + item.key}
              aria-hidden="true"
              className="tour-detail"
            >
              {item.text}
            </p>
          ))}
          <p key={playing ? "video" : screen.key} className="tour-detail">
            {failed
              ? "This screen could not load. Try selecting it again."
              : playing
                ? "Follow a sample order from product selection to checkout, payment and delivery."
                : screen.text}
          </p>
        </div>
        <button
          type="button"
          className="watch"
          aria-controls="tour-view"
          onClick={() => {
            target.current = active;
            setFailed(false);
            setPlaying(!playing);
          }}
        >
          {playing ? (
            <>
              <X size={20} />
              Back to {screen.label}
            </>
          ) : (
            <>
              <PlayCircle size={21} />
              Watch the 19-second tour
            </>
          )}
        </button>
      </div>
    </section>
  );
}
