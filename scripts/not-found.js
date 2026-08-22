const requestedPath = document.querySelector('[data-requested-path]');
if (requestedPath) {
  const source = document.referrer && new URL(document.referrer).origin === window.location.origin
    ? new URL(document.referrer).pathname
    : window.location.pathname;
  requestedPath.textContent = source === '/404.html' || source === '/en/404.html' ? '/unknown-route' : source;
}
