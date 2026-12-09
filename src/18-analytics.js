// Visit tracking (Google Analytics 4): off until ANALYTICS_ID is filled in, and only on the owner's own site
const ANALYTICS_ID = ''; // e.g. 'G-XXXXXXXXXX'
const ANALYTICS_HOSTS = ['chingyu.site', 'www.chingyu.site'];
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
  gtag('config', ANALYTICS_ID, { send_page_view: false });
  const view = () => gtag('event', 'page_view', { page_location: location.href, page_title: location.hash || '全屋' }); // each #page counts as a page; GA4 measures the time on it
  view();
  addEventListener('hashchange', view);
}
