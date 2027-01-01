(() => {
  const setup = document.getElementById("site-analytics");
  if (
    !setup ||
    location.protocol !== "https:" ||
    !["www.catshare.app", "catshare.app"].includes(location.hostname) ||
    location.pathname.replace(/\/$/, "") !==
      setup.dataset.path.replace(/\/$/, "")
  )
    return;

  const id = "G-7FXCGVC777";
  const key = "catshare.website.analytics";
  const panel = document.getElementById("analytics-choice");
  const settings = document.getElementById("analytics-settings");
  const status = document.getElementById("analytics-status");
  let choice;
  try {
    choice = localStorage.getItem(key);
  } catch {
    choice = "no";
  }
  let started = false;
  let observer;
  function tag() {
    window.dataLayer.push(arguments);
  }
  function event(name, extra = {}) {
    if (choice === "yes" || choice === "cookieless")
      tag("event", name, {
        send_to: id,
        site_area: "marketing_website",
        ...extra,
      });
  }

  // One visit per marketing-site session, even when the visitor reads multiple guides.
  const sessionKey = key + ".lastActivity";
  function touch() {
    if (choice !== "yes") return false;
    const now = Date.now();
    try {
      const last = Number(sessionStorage.getItem(sessionKey));
      sessionStorage.setItem(sessionKey, String(now));
      return !last || now - last >= 1800000;
    } catch {
      return true;
    }
  }
  function start() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    tag("consent", "default", {
      analytics_storage: choice === "yes" ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    tag("js", new Date());
    // Only transmit known page paths and campaign fields, never form values or search text.
    const page = new URL(setup.dataset.path, location.origin);
    const query = new URLSearchParams(location.search);
    for (const field of [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
    ]) {
      const value = query.get(field);
      if (value && /^[a-z0-9_. -]{1,100}$/i.test(value))
        page.searchParams.set(field, value);
    }
    tag("config", id, {
      send_page_view: false,
      page_location: page.href,
      page_referrer: document.referrer ? new URL(document.referrer).origin : "",
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      site_area: "marketing_website",
    });
    event("page_view");
    if (touch()) event("website_visit");
    if (page.pathname === "/features/") event("view_features");

    document.addEventListener(
      "click",
      (e) => {
        const link = e.target.closest?.("a[href]");
        if (!link || choice === "no") return;
        touch();
        const name =
          link.href === setup.dataset.demo
            ? "launch_demo"
            : link.href === setup.dataset.download
              ? "download_app"
              : link.href === setup.dataset.login
                ? "login_click"
                : null;
        if (name)
          event(name, {
            placement:
              link.closest("header,footer,section")?.id ||
              link.closest("header,footer,section")?.localName ||
              "content",
          });
      },
      true,
    );

    if (page.pathname === "/" && "IntersectionObserver" in window) {
      // React replaces the prerendered homepage on mount. Observe the replacement too.
      let current;
      const visible = new IntersectionObserver((entries) => {
        if (
          !entries.some(
            (entry) => entry.target.isConnected && entry.isIntersecting,
          )
        )
          return;
        event("view_pricing");
        visible.disconnect();
        observer.disconnect();
      });
      function watch() {
        const pricing = document.getElementById("pricing");
        if (pricing && pricing !== current) {
          visible.disconnect();
          current = pricing;
          visible.observe(pricing);
        }
      }
      observer = new MutationObserver(watch);
      observer.observe(document.getElementById("root"), { childList: true });
      watch();
    }
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(script);
  }

  function choose(value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* Apply for this page only. */
    }
    apply(value);
    settings.focus();
  }
  function apply(value) {
    const prior = choice;
    choice = value;
    panel.hidden = true;
    settings.hidden = false;
    settings.setAttribute("aria-expanded", "false");
    const enabled = choice === "yes" || choice === "cookieless";
    window["ga-disable-" + id] = !enabled;
    status.textContent =
      choice === "yes"
        ? "Analytics cookies are on."
        : choice === "cookieless"
          ? "Google Analytics is active without analytics cookies."
          : "Website analytics is off.";
    if (!enabled && prior === "yes") {
      try {
        sessionStorage.removeItem(sessionKey);
      } catch {
        /* Storage unavailable. */
      }
    }
    if (choice === "yes") {
      if (!started) start();
      else if (prior !== "yes") {
        tag("consent", "update", { analytics_storage: "granted" });
        if (touch()) event("website_visit");
      }
    } else {
      if (started && prior === "yes")
        tag("consent", "update", { analytics_storage: "denied" });
      if (choice === "cookieless") start();
    }
  }
  settings.onclick = () => {
    panel.hidden = !panel.hidden;
    settings.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) panel.querySelector("button").focus();
  };
  panel.querySelector("[data-allow]").onclick = () => choose("yes");
  panel.querySelector("[data-decline]").onclick = () => choose("no");
  panel.querySelector("[data-close]").onclick = () => {
    panel.hidden = true;
    settings.setAttribute("aria-expanded", "false");
    settings.focus();
  };
  window.addEventListener("storage", (e) => {
    if (e.key === key || e.key === null)
      apply(e.newValue === "yes" ? "yes" : "no");
  });
  // A saved decision always wins. A failed or unknown region never loads GA.
  if (choice === "yes" || choice === "no") {
    apply(choice);
  } else {
    apply(null);
    if (!window.navigator?.globalPrivacyControl) {
      fetch("/api/analytics-mode", {
        cache: "no-store",
        credentials: "omit",
        referrerPolicy: "no-referrer",
      })
        .then((response) => (response.ok ? response.text() : "off"))
        .then((mode) => {
          if (choice === null && mode === "cookieless" && panel.hidden)
            apply(mode);
        })
        .catch(() => {
          /* Leave analytics off. */
        });
    }
  }
})();
