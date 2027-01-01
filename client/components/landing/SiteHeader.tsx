import React from "react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Menu, Rocket, X } from "lucide-react";
import { DOWNLOAD_URL, LOGIN_URL, DEMO_URL, navigation } from "./content";

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a
      className="cs-brand"
      href="/#top"
      onClick={onClick}
      aria-label="CatShare home"
    >
      <img src="/images/brand.webp" alt="" width="40" height="40" />
      <span>CatShare</span>
    </a>
  );
}

export function DownloadLink({
  className = "",
  children = "Download app",
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      className={`cs-button ${className.includes("cs-button-outline") ? "" : "cs-button-primary"} ${className}`}
      href={DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export function DemoLink({ className = "" }: { className?: string }) {
  return (
    <a className={`cs-button cs-button-primary ${className}`} href={DEMO_URL}>
      <Rocket size={18} aria-hidden="true" />
      Launch Demo
    </a>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 820px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <header className="cs-header">
      <div className="cs-container cs-bar">
        <Brand onClick={() => setOpen(false)} />
        <nav className="cs-desktop-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="cs-header-actions">
          <a className="cs-login" href={LOGIN_URL}>
            Log in
          </a>
          <DemoLink />
        </div>
        <button
          type="button"
          ref={toggle}
          className="cs-menu-button"
          aria-expanded={open}
          aria-controls="catshare-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav
        id="catshare-mobile-nav"
        className="cs-mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {navigation.map(({ href, label }) => (
          <a href={href} key={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href={LOGIN_URL} onClick={() => setOpen(false)}>
          Log in
        </a>
        <DemoLink />
      </nav>
    </header>
  );
}
