import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./landing.css";

export default function NotFound() {
  return (
    <main className="cs-site cs-not-found">
      <div className="cs-not-found-card">
        <Link to="/" className="cs-brand" aria-label="CatShare home">
          <img src="/CatShare_logo.png" alt="" width="40" height="40" />
          CatShare<span className="cs-brand-dot">.</span>
        </Link>
        <h1>Page not found</h1>
        <p>
          Sorry, we couldn't find that page. Head back to CatShare to explore
          our features and plans.
        </p>
        <Link to="/" className="cs-button cs-button-primary">
          <ArrowLeft size={18} aria-hidden="true" /> Return home
        </Link>
      </div>
    </main>
  );
}
