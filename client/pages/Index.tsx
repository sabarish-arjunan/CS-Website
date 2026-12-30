import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  CircleCheck,
  Store,
} from "lucide-react";
import {
  audiences,
  capabilities,
  features,
  industries,
  LOGIN_URL,
  navigation,
} from "@/components/landing/content";
import {
  Brand,
  DownloadLink,
  SiteHeader,
} from "@/components/landing/SiteHeader";
import { Pricing } from "@/components/landing/Pricing";
import "./landing.css";

function Hero() {
  return (
    <section className="cs-hero" aria-labelledby="hero-title">
      <div className="cs-container cs-hero-layout">
        <div className="cs-hero-copy">
          <p className="cs-hero-kicker">
            <span /> Commerce made simple
          </p>
          <h1 id="hero-title">
            Your business.
            <br /> <span>Ready to sell.</span>
          </h1>
          <p className="cs-hero-description">
            Build your online store, create beautiful catalogs, receive orders
            and send professional invoices — all in one app.
          </p>
          <div className="cs-hero-actions">
            <DownloadLink>Download CatShare</DownloadLink>
            <a className="cs-button cs-button-light" href={LOGIN_URL}>
              Log in <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <a href="#features" className="cs-hero-explore">
            <ArrowDown size={17} aria-hidden="true" /> Explore what you can do
          </a>
        </div>
        <figure className="cs-hero-visual">
          <div className="cs-hero-image-wrap">
            <img
              src="/images/store.webp"
              width="800"
              height="533"
              alt="A phone displaying a CatShare baby clothing storefront"
              fetchPriority="high"
            />
            <div className="cs-image-label">
              <Store size={18} aria-hidden="true" /> Online storefront
            </div>
          </div>
          <figcaption>
            <CircleCheck size={18} aria-hidden="true" />
            <span>From catalog to customer, without the complexity.</span>
          </figcaption>
        </figure>
      </div>
      <div
        className="cs-container cs-hero-strip"
        aria-label="CatShare commerce workflow"
      >
        {[
          "Build your store",
          "Share your catalog",
          "Manage orders",
          "Send invoices",
        ].map((label, index) => (
          <div key={label}>
            <span className="cs-step-icon">
              <Check size={15} aria-hidden="true" />
            </span>
            {label}
            {index < 3 && (
              <ArrowRight
                className="cs-step-arrow"
                size={17}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function FeatureSection() {
  return (
    <section
      className="cs-section"
      id="features"
      aria-labelledby="features-title"
    >
      <div className="cs-container">
        <div className="cs-section-intro cs-intro-split">
          <div>
            <p className="cs-kicker">Built for your business</p>
            <h2 id="features-title">Everything you need to sell smarter.</h2>
          </div>
          <p>
            From your first product to your next customer, CatShare brings your
            store, catalogs, orders and invoices together in one place.
          </p>
        </div>
        <div className="cs-feature-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <article className="cs-feature" key={title}>
              <div className="cs-feature-icon">
                <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section
      className="cs-section cs-capabilities"
      aria-labelledby="capabilities-title"
    >
      <div className="cs-container">
        <div className="cs-section-intro cs-centered">
          <p className="cs-kicker">Make it yours</p>
          <h2 id="capabilities-title">Powerful tools. More possibilities.</h2>
          <p>
            Customize your storefront and catalogs, work faster, and reach
            customers wherever they are.
          </p>
        </div>
        <div className="cs-capability-grid">
          {capabilities.map(
            ({ icon: Icon, title, description, points, image, alt }) => (
              <article className="cs-capability" key={title}>
                <div className="cs-cap-image">
                  <img
                    src={image}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="533"
                  />
                </div>
                <div className="cs-cap-content">
                  <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul>
                    {points.map((point) => (
                      <li key={point}>
                        <Check size={15} aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function BusinessSection() {
  return (
    <section className="cs-section" aria-labelledby="business-title">
      <div className="cs-container cs-business-layout">
        <div className="cs-business-copy">
          <p className="cs-kicker">For every kind of seller</p>
          <h2 id="business-title">Your business. Your way.</h2>
          <p>
            CatShare adapts to your industry and lets you create custom product
            fields for the way you sell.
          </p>
          <ul className="cs-audience-list">
            {audiences.map((audience) => (
              <li key={audience}>
                <CircleCheck size={18} aria-hidden="true" />
                {audience}
              </li>
            ))}
          </ul>
        </div>
        <div className="cs-industry-grid" aria-label="Supported industries">
          {industries.map(({ icon: Icon, title }) => (
            <div className="cs-industry" key={title}>
              <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
              <span>{title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogAndCta() {
  return (
    <>
      <section
        id="blog"
        className="cs-section cs-blog"
        aria-labelledby="blog-title"
      >
        <div className="cs-container cs-blog-panel">
          <div className="cs-blog-copy">
            <p className="cs-kicker">Blog</p>
            <h2 id="blog-title">Grow your business with CatShare.</h2>
            <p>
              Tips, guides and ideas for online sellers. Our blog is coming
              soon.
            </p>
          </div>
          <div className="cs-blog-art" aria-hidden="true">
            <BookOpen size={78} strokeWidth={1.3} />
          </div>
        </div>
      </section>
      <section className="cs-final" aria-labelledby="final-title">
        <div className="cs-container cs-final-layout">
          <div>
            <h2 id="final-title">Ready to start selling smarter?</h2>
            <p>Turn your catalogs into real business growth with CatShare.</p>
          </div>
          <div className="cs-hero-actions">
            <DownloadLink>Download now</DownloadLink>
            <a className="cs-button cs-button-light" href={LOGIN_URL}>
              Log in <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function SiteFooter() {
  return (
    <footer className="cs-footer">
      <div className="cs-container">
        <div className="cs-footer-top">
          <div>
            <Brand />
            <p>Online stores, catalogs, orders and invoices.</p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map(({ href, label }) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
            <a href={LOGIN_URL}>Log in</a>
          </nav>
          <div className="cs-legal">
            <span>Privacy · link unavailable</span>
            <span>Terms · link unavailable</span>
          </div>
        </div>
        <div className="cs-copyright">
          © {new Date().getFullYear()} CatShare
        </div>
      </div>
    </footer>
  );
}

export default function Website() {
  return (
    <div className="cs-site" id="top">
      <a href="#main" className="cs-skip-link">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <FeatureSection />
        <Capabilities />
        <BusinessSection />
        <Pricing />
        <BlogAndCta />
      </main>
      <SiteFooter />
    </div>
  );
}
