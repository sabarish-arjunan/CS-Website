import React from "react";
import { topics } from "../client/pages/Features";
import {
  featureHref,
  featureId,
} from "../client/components/landing/featureLinks";
const entries = topics.flatMap((t) => t.items);
export function Options({ slug }: { slug: string }) {
  const rows = entries.filter(([name]) =>
    featureHref(name).startsWith("/" + slug + "/"),
  );
  if (!rows.length) return null;
  return (
    <div className="guide-options">
      {rows.map(([name, desc]) => (
        <section id={featureId(name)} key={name}>
          <h2>{name}</h2>
          <p>{desc}</p>
        </section>
      ))}
    </div>
  );
}
export function PackExample() {
  return (
    <fieldset className="pack-demo">
      <legend>Try a pack size</legend>
      <p>One carton minimum · ₹50 per cup</p>
      {[6, 12, 24].map((n, i) => (
        <React.Fragment key={n}>
          <input
            type="radio"
            name="carton"
            defaultChecked={i === 0}
            id={"pack-" + n}
          />
          <label htmlFor={"pack-" + n}>{n} cups</label>
          <div>
            {[1, 2, 3].map((k) => (
              <span key={k}>
                {n * k} cups<b>₹{(50 * n * k).toLocaleString("en-IN")}</b>
              </span>
            ))}
          </div>
        </React.Fragment>
      ))}
    </fieldset>
  );
}
