(function () {
  function pageName() {
    return document.body.getAttribute('data-service') || document.title;
  }

  function classifyHref(href) {
    if (!href) return 'button';
    if (href.indexOf('wa.me') !== -1) return 'whatsapp';
    if (href.indexOf('mailto:') === 0) return 'email';
    if (href.indexOf('tel:') === 0) return 'phone';
    if (href.charAt(0) === '#' || href.indexOf('/#') === 0) return 'internal_anchor';
    if (href.indexOf('http') === 0) return 'external';
    return 'internal';
  }

  document.addEventListener('click', function (event) {
    var el = event.target.closest('[data-cta]');
    if (el) {
      var href = el.getAttribute('href') || '';
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'cta_click',
        cta_location: el.getAttribute('data-cta') || '',
        cta_text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120),
        cta_type: classifyHref(href),
        service_page: pageName(),
        link_url: el.href || href
      });
    }

    var serviceLink = event.target.closest('a.service-link, a.related-card');
    if (!serviceLink) return;
    var serviceLabel = serviceLink.querySelector('strong') || serviceLink;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'service_click',
      service_page: pageName(),
      service_link_text: (serviceLabel.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120),
      service_link_url: serviceLink.href
    });
  });
})();
