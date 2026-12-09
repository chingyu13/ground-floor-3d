// Visit tracking (Google Analytics 4), only on the owner's own sites; page views per #page and time on page come from GA4's enhanced measurement
const ANALYTICS_ID = 'G-0RYY8Y7D5J';
const ANALYTICS_HOSTS = ['chingyu.site', 'www.chingyu.site', 'chingyu13.github.io'];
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
}
