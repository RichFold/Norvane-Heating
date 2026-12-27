// Cookie consent for Google Analytics. Google Tag Manager is not requested, and no analytics cookie
// is set, until the visitor accepts. Only loaded on public pages, with the container ID in data-gtm.
(() => {
  const KEY = "norvane:analytics-consent"; // "granted" or "denied"
  const gtmId = document.currentScript.dataset.gtm;

  // Storage can be blocked by browser settings. Then nothing is remembered and the banner returns.
  const read = () => {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  };
  const save = (choice) => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {}
  };

  // Google Tag Manager's own install snippet, run once.
  let loaded = false;
  function loadTagManager() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      dataLayer.push(arguments);
    }
    gtag("js", new Date());
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.append(script);
  }

  function clearAnalyticsCookies() {
    for (const cookie of document.cookie.split("; ")) {
      const name = cookie.split("=")[0];
      if (!/^_ga(_|$)/.test(name)) continue;
      for (const domain of ["", `; domain=${location.hostname}`]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }

  const banner = document.createElement("section");
  banner.id = "consent";
  banner.setAttribute("aria-label", "Cookie consent");
  banner.hidden = true;
  banner.innerHTML = `<p><strong>Can we use analytics cookies?</strong> Google Analytics would show us how this demo is used. Its cookies last up to 2 years and are only set if you accept.</p>
<div><button class="btn teal" type="button" data-choice="granted">Accept</button><button class="btn teal" type="button" data-choice="denied">Reject</button></div>`;
  banner.addEventListener("click", (event) => {
    const choice = event.target.dataset.choice;
    if (!choice) return;
    save(choice);
    banner.hidden = true;
    if (choice === "granted") return loadTagManager();
    clearAnalyticsCookies();
    // A tag that is already running can only be stopped by leaving the page.
    if (loaded) location.reload();
  });

  const settings = document.createElement("button");
  settings.id = "consent-settings";
  settings.type = "button";
  settings.textContent = "Cookie settings";
  settings.addEventListener("click", () => {
    banner.hidden = false;
    banner.querySelector("button").focus();
  });

  // Deferred script: the document is already parsed.
  document.querySelector(".site-footer .wrap").append(settings);
  document.body.append(banner);
  if (read() === "granted") {
    loadTagManager();
  } else {
    clearAnalyticsCookies();
    banner.hidden = read() === "denied";
  }
})();
