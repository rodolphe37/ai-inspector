// Audience measurement with MyAnalyticsPro (the author's own tool) for the public site ai-inspector.rodolphe-augusto.fr.
// It only counts page visits (address without the query string, referrer, device type), never content or analysis results,
// and nothing is sent before the visitor clicks "Accept" in the tool's banner. This file sets up the queue and the site
// identifier before the external script (https://my-analytics-project.netlify.app/analytics.js, loaded "async" right after).
(function () {
  window.analyticsPro =
    window.analyticsPro ||
    function () {
      (window.analyticsPro.q = window.analyticsPro.q || []).push(arguments);
    };
  window.analyticsPro('init', 'AW-NDHDMX8FS');

  // "Change my choice" (Security page): forgets the stored choice, then reloads so the banner asks again.
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!(target instanceof Element) || !target.closest('[data-audience-reset]')) return;
    document.cookie = 'analytics_consent=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax';
    window.location.reload();
  });
})();
