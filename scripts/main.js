const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
const navLinks = document.querySelectorAll('.desktop-nav a, .mobile-menu a[href^="#"]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isEnglish = document.documentElement.lang === 'en';
const siteRoot = new URL('../', document.currentScript.src);
const siteFile = (path) => new URL(path, siteRoot).href;

const whatsappLink = document.createElement('a');
const whatsappMessage = isEnglish
  ? 'Hi Andrea, I found AR-Tech online and would like to discuss a project.'
  : 'Ciao Andrea, ho trovato AR-Tech online e vorrei parlarti di un progetto.';
whatsappLink.className = 'whatsapp-float';
whatsappLink.href = `https://wa.me/393405567578?text=${encodeURIComponent(whatsappMessage)}`;
whatsappLink.target = '_blank';
whatsappLink.rel = 'noopener noreferrer';
whatsappLink.setAttribute('aria-label', isEnglish ? 'Contact Andrea on WhatsApp' : 'Contatta Andrea su WhatsApp');
whatsappLink.innerHTML = `<img src="${siteFile('assets/icons/whatsapp.svg')}" alt="" aria-hidden="true">`;
document.body.append(whatsappLink);

const pageTransition = document.createElement('div');
pageTransition.className = 'page-transition page-transition-enter';
pageTransition.setAttribute('aria-hidden', 'true');
pageTransition.innerHTML = `<img src="${siteFile('assets/brand/logo-primary-green.png')}" alt=""><i></i>`;
document.body.append(pageTransition);

requestAnimationFrame(() => requestAnimationFrame(() => pageTransition.classList.remove('page-transition-enter')));

document.querySelectorAll('a[href]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || link.target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    const targetUrl = new URL(link.href, window.location.href);
    if (targetUrl.origin !== window.location.origin || targetUrl.pathname === window.location.pathname && targetUrl.hash) return;
    event.preventDefault();
    pageTransition.classList.add('page-transition-leave');
    window.setTimeout(() => { window.location.href = targetUrl.href; }, reducedMotion ? 0 : 360);
  });
});

window.addEventListener('pageshow', () => pageTransition.classList.remove('page-transition-leave'));

const closeMenu = () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', isEnglish ? 'Open menu' : 'Apri il menu');
  mobileMenu?.classList.remove('open');
  document.body.classList.remove('menu-open');
};

menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  menuToggle.setAttribute(
    'aria-label',
    open ? (isEnglish ? 'Open menu' : 'Apri il menu') : (isEnglish ? 'Close menu' : 'Chiudi il menu'),
  );
  mobileMenu?.classList.toggle('open', !open);
  document.body.classList.toggle('menu-open', !open);
});

navLinks.forEach((link) => link.addEventListener('click', closeMenu));

const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 20);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const revealElements = document.querySelectorAll('.reveal');
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((element) => element.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px' },
  );
  revealElements.forEach((element) => revealObserver.observe(element));
}

const sections = document.querySelectorAll('main section[id]');
const desktopLinks = document.querySelectorAll('.desktop-nav a[href^="#"]');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      desktopLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: '-35% 0px -55%', threshold: 0 },
);
sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const contactDialog = document.querySelector('[data-contact-dialog]');
document.querySelectorAll('[data-contact-open]').forEach((button) => {
  button.addEventListener('click', () => contactDialog?.showModal());
});
document.querySelectorAll('[data-contact-close]').forEach((button) => {
  button.addEventListener('click', () => contactDialog?.close());
});
contactDialog?.addEventListener('click', (event) => {
  if (event.target === contactDialog) contactDialog.close();
});

document.querySelectorAll('[data-contact-form]').forEach((form) => {
  const status = form.querySelector('[data-form-status]');
  const submitButton = form.querySelector('[data-form-submit]');
  const defaultButtonContent = submitButton?.innerHTML;
  const successDialog = document.createElement('dialog');
  successDialog.className = 'form-success-dialog';
  successDialog.setAttribute('aria-labelledby', 'form-success-title');
  successDialog.innerHTML = `
    <button class="form-success-close" type="button" data-success-close aria-label="${isEnglish ? 'Close confirmation' : 'Chiudi conferma'}">×</button>
    <div class="form-success-mark" aria-hidden="true"><i></i></div>
    <p class="kicker">${isEnglish ? 'ENQUIRY / RECEIVED' : 'RICHIESTA / RICEVUTA'}</p>
    <h2 id="form-success-title">${isEnglish ? 'Message received.' : 'Messaggio ricevuto.'}</h2>
    <p>${isEnglish
      ? 'Thank you for contacting me. I will review the details and reply personally as soon as possible.'
      : 'Grazie per avermi contattato. Leggerò i dettagli e ti risponderò personalmente appena possibile.'}</p>
    <div class="form-success-meta">
      <span><small>${isEnglish ? 'CONTACT' : 'REFERENTE'}</small><strong>Andrea Ruzittu</strong></span>
      <span><small>${isEnglish ? 'REPLY' : 'RISPOSTA'}</small><strong>${isEnglish ? 'Normally within a few hours' : 'Normalmente entro poche ore'}</strong></span>
    </div>
    <div class="form-success-actions">
      <button class="button button-primary" type="button" data-success-close>${isEnglish ? 'Done, close' : 'Perfetto, chiudi'}</button>
      <a class="button" href="${siteFile(isEnglish ? 'en/index.html' : 'index.html')}">${isEnglish ? 'Back to home' : 'Torna alla home'}</a>
    </div>`;
  document.body.append(successDialog);

  successDialog.querySelectorAll('[data-success-close]').forEach((button) => button.addEventListener('click', () => successDialog.close()));
  successDialog.addEventListener('click', (event) => {
    if (event.target === successDialog) successDialog.close();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const payload = Object.fromEntries(new FormData(form).entries());
    payload._url = window.location.href;
    payload._replyto = payload.email;
    const endpoint = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');

    if (status) {
      status.className = 'form-status is-loading';
      status.textContent = isEnglish ? 'Sending your enquiry…' : 'Invio della richiesta in corso…';
    }
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = isEnglish ? 'Sending…' : 'Invio…';
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error('Submission rejected');

      form.reset();
      if (status) {
        status.className = 'form-status is-success';
        status.textContent = isEnglish
          ? 'Enquiry sent. Andrea will reply as soon as possible.'
          : 'Richiesta inviata. Andrea ti risponderà appena possibile.';
      }
      successDialog.showModal();
    } catch {
      if (status) {
        status.className = 'form-status is-error';
        status.innerHTML = isEnglish
          ? 'The message could not be sent. Write to <a href="mailto:ruzittu.andrea97@gmail.com">ruzittu.andrea97@gmail.com</a>.'
          : 'Non è stato possibile inviare. Scrivi a <a href="mailto:ruzittu.andrea97@gmail.com">ruzittu.andrea97@gmail.com</a>.';
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = defaultButtonContent;
      }
    }
  });
});
