(function () {
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobileMenu');
  var scrim = document.querySelector('.nav-scrim');

  if (toggle && menu) {
    var firstLink = menu.querySelector('a');
    var focusTimer;

    function isOpen() {
      return menu.classList.contains('is-open');
    }

    function setOpen(open, focusFirst, returnFocus) {
      toggle.classList.toggle('is-open', open);
      menu.classList.toggle('is-open', open);
      if (scrim) scrim.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');

      clearTimeout(focusTimer);
      if (open && focusFirst && firstLink) {
        focusTimer = setTimeout(function () {
          firstLink.focus();
        }, 250);
      }
      if (!open && returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      var open = !isOpen();
      setOpen(open, open, false);
    });

    if (scrim) {
      scrim.addEventListener('click', function () {
        setOpen(false, false, false);
      });
    }

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false, false, false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false, false, true);
      }
    });

    document.addEventListener('click', function (event) {
      if (isOpen() && !menu.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false, false, false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && isOpen()) setOpen(false, false, false);
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[data-cta]');
    if (!link) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'cta_click',
      cta_location: link.getAttribute('data-cta') || '',
      service_page: document.body.getAttribute('data-service') || document.title,
      link_url: link.href
    });
  });
})();
