{
const STORAGE_KEY = 'artech_cookie_consent_v1';
const CONSENT_VERSION = 1;
const isEnglish = document.documentElement.lang === 'en';
const siteRoot = new URL('../', document.currentScript.src);
const policyHref = new URL(isEnglish ? 'en/cookie.html' : 'cookie.html', siteRoot).href;

const copy = isEnglish
  ? {
      title: 'Your privacy, clearly explained.',
      intro: 'AR-Tech currently uses only technical storage needed to remember your choices. Optional analytics or marketing tools remain blocked unless you explicitly allow them.',
      necessaryOnly: 'Necessary only',
      acceptAll: 'Accept all',
      customize: 'Customise',
      save: 'Save preferences',
      close: 'Close and keep necessary only',
      detailsTitle: 'Choose what you allow',
      necessary: 'Necessary',
      necessaryText: 'Required for security, navigation and remembering this choice. Always active.',
      analytics: 'Analytics',
      analyticsText: 'Anonymous usage measurements. No analytics service is currently installed.',
      marketing: 'Marketing',
      marketingText: 'Advertising or profiling tools. None are currently installed.',
      policy: 'Read the Cookie Policy',
      reopen: 'Cookie preferences',
      statusOn: 'Active',
    }
  : {
      title: 'La tua privacy, senza giri di parole.',
      intro: 'AR-Tech utilizza attualmente solo memoria tecnica necessaria a ricordare le tue scelte. Eventuali strumenti analytics o marketing restano bloccati finché non li autorizzi espressamente.',
      necessaryOnly: 'Solo necessari',
      acceptAll: 'Accetta tutti',
      customize: 'Personalizza',
      save: 'Salva preferenze',
      close: 'Chiudi e mantieni solo i necessari',
      detailsTitle: 'Scegli cosa autorizzare',
      necessary: 'Necessari',
      necessaryText: 'Servono per sicurezza, navigazione e memorizzazione della scelta. Sono sempre attivi.',
      analytics: 'Analytics',
      analyticsText: 'Misurazione anonima dell’utilizzo. Attualmente non è installato alcun servizio analytics.',
      marketing: 'Marketing',
      marketingText: 'Strumenti pubblicitari o di profilazione. Attualmente non ne è installato nessuno.',
      policy: 'Leggi la Cookie Policy',
      reopen: 'Preferenze cookie',
      statusOn: 'Attivi',
    };

const addSixMonths = (date = new Date()) => {
  const expiry = new Date(date);
  expiry.setMonth(expiry.getMonth() + 6);
  return expiry.toISOString();
};

const readConsent = () => {
  try {
    const consent = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!consent || consent.version !== CONSENT_VERSION || !consent.expiresAt) return null;
    if (Date.parse(consent.expiresAt) <= Date.now()) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return consent;
  } catch {
    return null;
  }
};

const activateCategory = (category) => {
  document.querySelectorAll(`script[type="text/plain"][data-cookie-category="${category}"]`).forEach((blocked) => {
    if (blocked.dataset.activated === 'true') return;
    const script = document.createElement('script');
    [...blocked.attributes].forEach(({ name, value }) => {
      if (!['type', 'data-cookie-category', 'data-activated'].includes(name)) script.setAttribute(name, value);
    });
    script.textContent = blocked.textContent;
    blocked.dataset.activated = 'true';
    blocked.after(script);
  });
  document.querySelectorAll(`[data-cookie-category="${category}"][data-cookie-src]`).forEach((element) => {
    if (!element.src) element.src = element.dataset.cookieSrc;
  });
};

const applyConsent = (consent) => {
  document.documentElement.dataset.consentAnalytics = String(Boolean(consent.analytics));
  document.documentElement.dataset.consentMarketing = String(Boolean(consent.marketing));
  if (consent.analytics) activateCategory('analytics');
  if (consent.marketing) activateCategory('marketing');
  document.dispatchEvent(new CustomEvent('artech:consent-update', { detail: consent }));
};

const saveConsent = ({ analytics = false, marketing = false }) => {
  const consent = {
    version: CONSENT_VERSION,
    necessary: true,
    analytics: Boolean(analytics),
    marketing: Boolean(marketing),
    decidedAt: new Date().toISOString(),
    expiresAt: addSixMonths(),
  };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(consent)); } catch {}
  applyConsent(consent);
  return consent;
};

const banner = document.createElement('section');
banner.className = 'cookie-banner';
banner.setAttribute('role', 'dialog');
banner.setAttribute('aria-modal', 'false');
banner.setAttribute('aria-labelledby', 'cookie-title');
banner.setAttribute('aria-describedby', 'cookie-description');
banner.innerHTML = `
  <button class="cookie-close" type="button" aria-label="${copy.close}" data-cookie-necessary>×</button>
  <div class="cookie-summary">
    <p class="kicker">PRIVACY / COOKIE</p>
    <h2 id="cookie-title">${copy.title}</h2>
    <p id="cookie-description">${copy.intro}</p>
    <a href="${policyHref}">${copy.policy} <b>↗</b></a>
  </div>
  <div class="cookie-details" data-cookie-details hidden>
    <h3>${copy.detailsTitle}</h3>
    <label class="cookie-category cookie-category-locked">
      <span><strong>${copy.necessary}</strong><small>${copy.necessaryText}</small></span>
      <em>${copy.statusOn}</em>
    </label>
    <label class="cookie-category">
      <span><strong>${copy.analytics}</strong><small>${copy.analyticsText}</small></span>
      <input type="checkbox" data-cookie-analytics><i aria-hidden="true"></i>
    </label>
    <label class="cookie-category">
      <span><strong>${copy.marketing}</strong><small>${copy.marketingText}</small></span>
      <input type="checkbox" data-cookie-marketing><i aria-hidden="true"></i>
    </label>
    <button class="button button-primary cookie-save" type="button" data-cookie-save>${copy.save}</button>
  </div>
  <div class="cookie-actions">
    <button class="button" type="button" data-cookie-necessary>${copy.necessaryOnly}</button>
    <button class="button" type="button" data-cookie-customize>${copy.customize}</button>
    <button class="button button-primary" type="button" data-cookie-all>${copy.acceptAll}</button>
  </div>
`;
document.body.append(banner);

const settingsButton = document.createElement('button');
settingsButton.className = 'cookie-settings-trigger';
settingsButton.type = 'button';
settingsButton.setAttribute('aria-label', copy.reopen);
settingsButton.innerHTML = '<i aria-hidden="true"><b></b><b></b><b></b></i>';
document.body.append(settingsButton);

const analyticsInput = banner.querySelector('[data-cookie-analytics]');
const marketingInput = banner.querySelector('[data-cookie-marketing]');
const details = banner.querySelector('[data-cookie-details]');

const openBanner = (showDetails = false) => {
  const current = readConsent();
  analyticsInput.checked = Boolean(current?.analytics);
  marketingInput.checked = Boolean(current?.marketing);
  details.hidden = !showDetails;
  banner.classList.toggle('is-customizing', showDetails);
  banner.classList.add('is-visible');
  document.body.classList.add('cookie-banner-open');
  banner.querySelector(showDetails ? '[data-cookie-save]' : '[data-cookie-necessary]')?.focus({ preventScroll: true });
};

const closeBanner = () => {
  banner.classList.remove('is-visible');
  banner.classList.remove('is-customizing');
  document.body.classList.remove('cookie-banner-open');
  settingsButton.focus({ preventScroll: true });
};

banner.querySelectorAll('[data-cookie-necessary]').forEach((button) => button.addEventListener('click', () => {
  saveConsent({ analytics: false, marketing: false });
  closeBanner();
}));

banner.querySelector('[data-cookie-all]').addEventListener('click', () => {
  saveConsent({ analytics: true, marketing: true });
  closeBanner();
});

banner.querySelector('[data-cookie-customize]').addEventListener('click', () => {
  details.hidden = false;
  banner.classList.add('is-customizing');
  banner.querySelector('[data-cookie-save]').focus({ preventScroll: true });
});

banner.querySelector('[data-cookie-save]').addEventListener('click', () => {
  saveConsent({ analytics: analyticsInput.checked, marketing: marketingInput.checked });
  closeBanner();
});

settingsButton.addEventListener('click', () => openBanner(true));
document.querySelectorAll('[data-cookie-settings-open]').forEach((button) => button.addEventListener('click', () => openBanner(true)));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && banner.classList.contains('is-visible')) {
    saveConsent({ analytics: false, marketing: false });
    closeBanner();
  }
});

const storedConsent = readConsent();
if (storedConsent) applyConsent(storedConsent);
else requestAnimationFrame(() => openBanner(false));
}
