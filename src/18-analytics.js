// Visit tracking (Google Analytics 4), only on the owner's own sites; the first view is automatic, each #page is sent below; GA4 measures the time on each
const ANALYTICS_ID = 'G-0RYY8Y7D5J';
const ANALYTICS_HOSTS = ['chingyu.site', 'www.chingyu.site', 'chingyu13.github.io', 'renovation.livingroom.chingyu.site'];
if (ANALYTICS_ID && ANALYTICS_HOSTS.includes(location.hostname)) {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ANALYTICS_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    dataLayer.push(arguments);
  };
  gtag('js', new Date());
  gtag('config', ANALYTICS_ID);
  addEventListener('hashchange', () =>
    setTimeout(() => gtag('event', 'page_view', { page_location: location.href, page_title: document.title }), 300),
  ); // GA4 does not count #page changes by itself
}
