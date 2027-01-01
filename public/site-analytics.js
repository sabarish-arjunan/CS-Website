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
  let choice;
  try {
    choice = localStorage.getItem(key);
  } catch {
    /* Ask again on the next page. */
  }
  let started = false;
  let observer;
  function tag() {
    window.dataLayer.push(arguments);
  }
  function event(name, extra = {}) {
    if (choice === "yes")
      tag("event", name, {
        send_to: id,
        site_area: "marketing_website",
        ...extra,
      });
  }

  function start() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    tag("consent", "default", {
      analytics_storage: "granted",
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
    // One visit per marketing-site session, even when the visitor reads multiple guides.
    const sessionKey = key + ".lastActivity";
    function touch() {
      const now = Date.now();
      try {
        const last = Number(sessionStorage.getItem(sessionKey));
        sessionStorage.setItem(sessionKey, String(now));
        return !last || now - last >= 1800000;
      } catch {
        return true;
      }
    }
    if (touch()) event("website_visit");
    if (page.pathname === "/features/") event("view_features");

    document.addEventListener(
      "click",
      (e) => {
        const link = e.target.closest?.("a[href]");
        if (!link || choice !== "yes") return;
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
    choice = value;
    try {
      localStorage.setItem(key, choice);
    } catch {
      /* Apply for this page only. */
    }
    panel.hidden = true;
    settings.hidden = false;
    window["ga-disable-" + id] = choice !== "yes";
    if (choice === "yes") {
      if (started) tag("consent", "update", { analytics_storage: "granted" });
      else start();
    } else if (started) {
      tag("consent", "update", { analytics_storage: "denied" });
    }
  }
  settings.onclick = () => {
    panel.hidden = false;
    panel.querySelector("button").focus();
  };
  panel.querySelector("[data-allow]").onclick = () => choose("yes");
  panel.querySelector("[data-decline]").onclick = () => choose("no");
  if (choice === "yes" || choice === "no") choose(choice);
  else panel.hidden = false;
})();
