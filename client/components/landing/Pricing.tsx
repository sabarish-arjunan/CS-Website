import React from "react";
import { DemoLink } from "./SiteHeader";
import { Check, ChevronDown } from "lucide-react";
import {
  comparison,
  freeFeatures,
  DOWNLOAD_URL,
  LOGIN_URL,
  proFeatures,
} from "./content";

function Plan({ pro = false }: { pro?: boolean }) {
  const features = pro ? proFeatures : freeFeatures;
  return (
    <article className={`cs-plan ${pro ? "cs-plan-pro" : ""}`}>
      <div className="cs-plan-title">
        <h3>{pro ? "Pro" : "Free"}</h3>
        {pro && <span className="cs-plan-tag">Online store</span>}
      </div>
      <p className="cs-plan-description">
        {pro
          ? "Check current subscription prices in the Android app."
          : "Everything you need to get started."}
      </p>
      <p className="cs-price">
        ₹{pro ? "299" : "0"}
        <span>{pro ? " / month" : " forever"}</span>
      </p>
      <a
        className={`cs-button ${pro ? "cs-button-primary" : "cs-button-outline"}`}
        href={pro ? DOWNLOAD_URL : LOGIN_URL}
      >
        {pro ? "View Pro on Android" : "Manage account"}{" "}
      </a>
      <p className="cs-plan-includes">
        {pro ? "Everything in Free, plus:" : "What's included:"}
      </p>
      <ul className="cs-plan-list">
        {features.map((item) => (
          <li key={item}>
            <Check size={17} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Pricing() {
  return (
    <section
      className="cs-section cs-pricing"
      id="pricing"
      aria-labelledby="pricing-title"
    >
      <div className="cs-container">
        <div className="cs-section-intro cs-centered">
          <p className="cs-kicker">Pricing</p>
          <h2 id="pricing-title">Choose your CatShare plan</h2>
          <p>Start with a free catalogue. Upgrade to Pro when you’re ready to open your online store.</p>
          <DemoLink />
        </div>
        <div className="cs-plans">
          <Plan />
          <Plan pro />
        </div>
        <details className="cs-comparison">
          <summary>
            <span>Compare all features</span>
            <ChevronDown aria-hidden="true" size={22} />
          </summary>
          <div
            className="cs-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Free and Pro plan comparison"
          >
            <table>
              <caption className="sr-only">
                CatShare Free and Pro plan features
              </caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Free</th>
                  <th scope="col">Pro</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([feature, free, pro]) => (
                  <tr key={feature}>
                    <th scope="row">{feature}</th>
                    <td>
                      {free === "—" ? (
                        <span aria-label="Not available">—</span>
                      ) : (
                        free
                      )}
                    </td>
                    <td>
                      <span className="cs-table-pro">
                        <Check size={16} aria-hidden="true" />
                        {pro}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}
